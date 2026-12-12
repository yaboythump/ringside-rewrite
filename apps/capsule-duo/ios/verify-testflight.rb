# Confirms this exact upload in App Store Connect. Never prints authentication data.
require 'openssl'
require 'base64'
require 'json'
require 'net/http'
require 'uri'
encode = ->(value) { Base64.urlsafe_encode64(value, padding: false) }
now = Time.now.to_i
header = encode.call(JSON.generate(alg: 'ES256', kid: ENV.fetch('ASC_KEY_ID'), typ: 'JWT'))
claims = encode.call(JSON.generate(iss: ENV.fetch('ASC_ISSUER_ID'), iat: now, exp: now + 1200, aud: 'appstoreconnect-v1'))
input = "#{header}.#{claims}"
key = OpenSSL::PKey.read(File.binread(ARGV.fetch(0)))
signature = OpenSSL::ASN1.decode(key.sign('SHA256', input)).value.map { |p| p.value.to_s(2).rjust(32, "\x00") }.join
token = "#{input}.#{encode.call(signature)}"
get = lambda do |path, params|
  uri = URI("https://api.appstoreconnect.apple.com/v1/#{path}")
  uri.query = URI.encode_www_form(params)
  request = Net::HTTP::Get.new(uri)
  request['Authorization'] = "Bearer #{token}"
  response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true, open_timeout: 20, read_timeout: 30) { |http| http.request(request) }
  abort("App Store Connect confirmation failed: HTTP #{response.code}") unless response.is_a?(Net::HTTPSuccess)
  JSON.parse(response.body).fetch('data')
end
app = get.call('apps', {'filter[bundleId]'=>ENV.fetch('CD_BUNDLE')}).first
abort('App record unavailable during upload confirmation.') unless app
version = "#{ENV.fetch('GITHUB_RUN_NUMBER')}.#{ENV.fetch('GITHUB_RUN_ATTEMPT')}"
# Apple can take several minutes before a new build shows up.
36.times do |attempt|
  build = get.call('builds', {'filter[app]'=>app.fetch('id'), 'filter[version]'=>version, 'limit'=>'5'}).first
  if build
    status = build.fetch('attributes').fetch('processingState')
    result = {bundle: ENV.fetch('CD_BUNDLE'), version: version, build_id: build.fetch('id'), processing_state: status}
    File.write(File.join(ENV.fetch('RUNNER_TEMP'), 'capsule-duo-testflight-status.json'), JSON.pretty_generate(result))
    puts "Confirmed App Store Connect build #{version}: #{status}"
    File.open(ENV.fetch('GITHUB_STEP_SUMMARY'), 'a') { |f| f.puts("Dear Tomorrow build **#{version}** confirmed in App Store Connect: **#{status}**.") }
    abort('Apple marked the uploaded build invalid.') if %w[INVALID FAILED].include?(status)
    if status == 'VALID'
      marketing = get.call("builds/#{build.fetch('id')}/preReleaseVersion", {})
      abort('Unexpected marketing version; expected 1.0') unless marketing.dig('attributes', 'version') == '1.0'
      result[:marketing_version] = '1.0'
      group = get.call("apps/#{app.fetch('id')}/betaGroups", {}).find { |g| g.dig('attributes', 'isInternalGroup') && g.dig('attributes', 'name') == 'Me' }
      abort('Existing internal Me group was not found.') unless group
      current = get.call("betaGroups/#{group.fetch('id')}/builds", {'limit'=>'200'})
      unless current.any? { |b| b['id'] == build['id'] }
        uri = URI("https://api.appstoreconnect.apple.com/v1/betaGroups/#{group.fetch('id')}/relationships/builds")
        request = Net::HTTP::Post.new(uri)
        request['Authorization'] = "Bearer #{token}"
        request['Content-Type'] = 'application/json'
        request.body = JSON.generate(data: [{type:'builds',id:build['id']}])
        response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true) { |http| http.request(request) }
        abort("Apple refused internal testing assignment: HTTP #{response.code}") unless response.is_a?(Net::HTTPSuccess)
      end
      confirmed = get.call("betaGroups/#{group.fetch('id')}/builds", {'limit'=>'200'})
      abort('Internal group build membership remains unconfirmed.') unless confirmed.any? { |b| b['id'] == build['id'] }
      detail = get.call("builds/#{build.fetch('id')}/buildBetaDetail", {})
      6.times do
        break if detail.dig('attributes', 'internalBuildState') == 'IN_BETA_TESTING'
        sleep(5)
        detail = get.call("builds/#{build.fetch('id')}/buildBetaDetail", {})
      end
      abort('Apple has not yet made this build available for internal testing.') unless detail.dig('attributes', 'internalBuildState') == 'IN_BETA_TESTING'
      result[:internal_group] = group.dig('attributes','name')
      result[:internal_build_state] = detail.dig('attributes','internalBuildState')
      File.write(File.join(ENV.fetch('RUNNER_TEMP'), 'capsule-duo-testflight-status.json'), JSON.pretty_generate(result))
      puts "Version 1.0 build #{version}: VALID; confirmed in internal Me testing group (#{result[:internal_build_state]})."
      exit(0)
    end
  end
  sleep(20) if attempt < 35
end
abort('Upload returned, but this build is not yet visible in App Store Connect. TestFlight success is unconfirmed.')
