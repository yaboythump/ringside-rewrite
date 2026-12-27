# Updates only the existing app's draft listing. Never submits or releases an app.
require 'openssl'
require 'base64'
require 'json'
require 'net/http'
require 'uri'
key_path = ARGV.fetch(0)
listing = JSON.parse(File.read(File.join(__dir__, '..', 'release', 'listing.json')))
encode = ->(v) { Base64.urlsafe_encode64(v, padding: false) }
now = Time.now.to_i
header = encode.call(JSON.generate(alg: 'ES256', kid: ENV.fetch('ASC_KEY_ID'), typ: 'JWT'))
claims = encode.call(JSON.generate(iss: ENV.fetch('ASC_ISSUER_ID'), iat: now, exp: now + 1200, aud: 'appstoreconnect-v1'))
input = "#{header}.#{claims}"
key = OpenSSL::PKey.read(File.binread(key_path))
raw = OpenSSL::ASN1.decode(key.sign('SHA256', input)).value.map { |p| p.value.to_s(2).rjust(32, "\x00") }.join
token = "#{input}.#{encode.call(raw)}"
api = lambda do |method, path, data = nil|
  uri = URI("https://api.appstoreconnect.apple.com/v1/#{path}")
  klass = {'GET'=>Net::HTTP::Get,'POST'=>Net::HTTP::Post,'PATCH'=>Net::HTTP::Patch}.fetch(method)
  request = klass.new(uri)
  request['Authorization'] = "Bearer #{token}"
  request['Content-Type'] = 'application/json'
  request.body = JSON.generate(data: data) if data
  response = Net::HTTP.start(uri.hostname, uri.port, use_ssl: true, open_timeout: 20, read_timeout: 30) { |h| h.request(request) }
  body = response.body.to_s.empty? ? {} : JSON.parse(response.body)
  unless response.is_a?(Net::HTTPSuccess)
    detail = body.fetch('errors', []).map { |e| "#{e['code']}: #{e['detail']}" }.join('; ')
    raise "Apple #{method} #{path.split('?').first}: HTTP #{response.code}. #{detail}"
  end
  body['data']
end
result = {updated: [], blocked: []}
begin
  bundle = URI.encode_www_form('filter[bundleId]'=>ENV.fetch('CD_BUNDLE'))
  app = api.call('GET', "apps?#{bundle}").first or raise 'Existing app record not found'
  raise 'Unexpected app identity' unless app.dig('attributes','bundleId') == 'com.ctnetworkstudios.capsuleduo'
  result[:app_id] = app['id']
  versions = api.call('GET', "apps/#{app['id']}/appStoreVersions?filter[platform]=IOS")
  version = versions.find { |v| v.dig('attributes','versionString') == '1.0' } or raise 'Existing 1.0 version not found'
  api.call('PATCH', "appStoreVersions/#{version['id']}", {type:'appStoreVersions',id:version['id'],attributes:{releaseType:'MANUAL',copyright:'2026 CTNETWORK Studios'}})
  result[:updated] << 'Version 1.0 manual release control'
  locales = api.call('GET', "appStoreVersions/#{version['id']}/appStoreVersionLocalizations")
  locale = locales.find { |l| l.dig('attributes','locale') == 'en-US' }
  attrs = listing.slice('description','keywords','promotionalText').merge('supportUrl'=>listing['supportURL'],'marketingUrl'=>listing['marketingURL'])
  if locale
    api.call('PATCH', "appStoreVersionLocalizations/#{locale['id']}", {type:'appStoreVersionLocalizations',id:locale['id'],attributes:attrs})
  else
    api.call('POST', 'appStoreVersionLocalizations', {type:'appStoreVersionLocalizations',attributes:attrs.merge(locale:'en-US'),relationships:{appStoreVersion:{data:{type:'appStoreVersions',id:version['id']}}}})
  end
  result[:updated] << 'English description, keywords, promotional text, support and marketing URLs'
  infos = api.call('GET', "apps/#{app['id']}/appInfos")
  info = infos.find { |i| i.dig('attributes','appStoreState') == 'PREPARE_FOR_SUBMISSION' }
  if info
    info_locales = api.call('GET', "appInfos/#{info['id']}/appInfoLocalizations")
    info_locale = info_locales.find { |l| l.dig('attributes','locale') == 'en-US' }
    if info_locale
      api.call('PATCH', "appInfoLocalizations/#{info_locale['id']}", {type:'appInfoLocalizations',id:info_locale['id'],attributes:{subtitle:listing['subtitle'],privacyPolicyUrl:listing['privacyURL']}})
      result[:updated] << 'Subtitle and privacy policy URL'
    end
  end
  raise 'No editable US app information found' unless info && info_locale
  name = 'Dear Tomorrow: Time Capsule'
  path = "appInfoLocalizations/#{info_locale['id']}"
  api.call('PATCH', path, {type:'appInfoLocalizations',id:info_locale['id'],attributes:{name:name}})
  saved = api.call('GET', path)
  raise 'Store name readback failed' unless saved.dig('attributes','name') == name
  result[:updated] << "Verified store name: #{name}"
  result[:blocked] << 'Banking and W-9 incomplete; Paid Apps Agreement pending user info at last browser verification'
  result[:blocked] << 'Age rating, content rights, privacy questionnaire and review contact require final verification'
rescue => e
  result[:blocked] << e.message
end
File.write(File.join(ENV.fetch('RUNNER_TEMP'), 'dear-tomorrow-listing-status.json'), JSON.pretty_generate(result))
puts JSON.pretty_generate(result)
# A listing blocker must not be misreported as a failed binary upload.
