# Draft-only App Store preparation. Never creates an app, submits review, or releases.
require 'openssl'
require 'base64'
require 'json'
require 'net/http'
require 'uri'
require 'digest'
require 'date'
root = File.expand_path('..', __dir__)
listing = JSON.parse(File.read(File.join(root, 'apps/capsule-duo/release/listing.json')))
config = JSON.parse(File.read(File.join(root, 'release-assets/dear-tomorrow/build.json')))
encode = ->(v) { Base64.urlsafe_encode64(v, padding: false) }
now = Time.now.to_i
h = encode.call(JSON.generate(alg:'ES256',kid:ENV.fetch('ASC_KEY_ID'),typ:'JWT'))
c = encode.call(JSON.generate(iss:ENV.fetch('ASC_ISSUER_ID'),iat:now,exp:now+1200,aud:'appstoreconnect-v1'))
key = OpenSSL::PKey.read(File.binread(ARGV.fetch(0)))
raw = OpenSSL::ASN1.decode(key.sign('SHA256', "#{h}.#{c}")).value.map { |v| v.value.to_s(2).rjust(32,"\x00") }.join
token = "#{h}.#{c}.#{encode.call(raw)}"
api = lambda do |method,path,data=nil|
  uri = URI("https://api.appstoreconnect.apple.com/v1/#{path}")
  request = {'GET'=>Net::HTTP::Get,'POST'=>Net::HTTP::Post,'PATCH'=>Net::HTTP::Patch}.fetch(method).new(uri)
  request['Authorization'] = "Bearer #{token}"; request['Content-Type']='application/json'
  request.body=JSON.generate(data:data) if data
  response=Net::HTTP.start(uri.hostname,uri.port,use_ssl:true,open_timeout:20,read_timeout:60) { |http| http.request(request) }
  payload=response.body.to_s.empty? ? {} : JSON.parse(response.body)
  unless response.is_a?(Net::HTTPSuccess)
    detail=payload.fetch('errors',[]).map { |e| "#{e['code']}: #{e['detail']}" }.join('; ')
    raise "Apple #{method} #{path.split('?').first}: HTTP #{response.code}. #{detail}"
  end
  payload['data']
end
report={updated:[],screenshots:[],blocked:[]}
begin
  app=api.call('GET','apps/6840224189')
  raise 'App identity mismatch' unless app.dig('attributes','bundleId')=='com.ctnetworkstudios.capsuleduo'
  report[:content_rights_declaration]=app.dig('attributes','contentRightsDeclaration')
  begin
    schedule=api.call('GET',"apps/#{app['id']}/appPriceSchedule")
    base=api.call('GET',"appPriceSchedules/#{schedule['id']}/baseTerritory")
    prices=api.call('GET',"appPriceSchedules/#{schedule['id']}/manualPrices?limit=200&include=appPricePoint,territory")
    today=Date.today.iso8601
    current=prices.find do |p|
      a=p.fetch('attributes')
      p.dig('relationships','territory','data','id')=='USA' && (a['startDate'].nil? || a['startDate']<=today) && (a['endDate'].nil? || a['endDate']>today)
    end
    if current
      point=api.call('GET',"appPricePoints/#{current.dig('relationships','appPricePoint','data','id')}")
      report[:pricing]={base_territory:base['id'],us_customer_price:point.dig('attributes','customerPrice'),verified_499:point.dig('attributes','customerPrice').to_s=='4.99'}
      report[:blocked] << 'US current price is not $4.99' unless report[:pricing][:verified_499]
    else
      report[:blocked] << 'Current US manual price was not found; verify price schedule in App Store Connect'
    end
  rescue => e
    report[:blocked] << "Pricing verification: #{e.message}"
  end
  versions=api.call('GET',"apps/#{app['id']}/appStoreVersions?filter[platform]=IOS")
  version=versions.find { |v| v.dig('attributes','versionString')=='1.0' } or raise 'Existing version 1.0 missing'
  build=api.call('GET',"builds/#{config.fetch('build_id')}")
  raise 'Build is not VALID' unless build.dig('attributes','processingState')=='VALID'
  raise 'Build number mismatch' unless build.dig('attributes','version')==config.fetch('version')
  pre=api.call('GET',"builds/#{build['id']}/preReleaseVersion")
  raise 'Marketing version mismatch' unless pre.dig('attributes','version')=='1.0'
  api.call('PATCH',"appStoreVersions/#{version['id']}",{type:'appStoreVersions',id:version['id'],attributes:{releaseType:'MANUAL',copyright:'2026 CTNETWORK Studios'},relationships:{build:{data:{type:'builds',id:build['id']}}}})
  report[:updated] << "Selected VALID 1.0 build #{config['version']}; manual release retained"
  locale=api.call('GET',"appStoreVersions/#{version['id']}/appStoreVersionLocalizations").find { |v| v.dig('attributes','locale')=='en-US' } or raise 'English listing missing'
  api.call('PATCH',"appStoreVersionLocalizations/#{locale['id']}",{type:'appStoreVersionLocalizations',id:locale['id'],attributes:listing.slice('description','keywords','promotionalText').merge('supportUrl'=>listing['supportURL'],'marketingUrl'=>listing['marketingURL'])})
  report[:updated] << 'English listing and functional support/marketing URLs'
  info=api.call('GET',"apps/#{app['id']}/appInfos").find { |v| v.dig('attributes','appStoreState')=='PREPARE_FOR_SUBMISSION' }
  if info
    begin
      declaration=api.call('GET',"appInfos/#{info['id']}/ageRatingDeclaration")
      # Private file exchange is disclosed as messaging; there is no public feed.
      age={advertising:false,gambling:false,healthOrWellnessTopics:false,lootBox:false,
           messagingAndChat:true,parentalControls:false,ageAssurance:false,socialMedia:false,
           socialMediaAgeRestricted:false,sharedLocation:false,datingAndRelationships:false,
           unrestrictedWebAccess:false,userGeneratedContent:false,kidsAgeBand:nil}
      %w[alcoholTobaccoOrDrugUseOrReferences contests gamblingSimulated gunsOrOtherWeapons
         medicalOrTreatmentInformation profanityOrCrudeHumor sexualContentGraphicAndNudity
         sexualContentOrNudity horrorOrFearThemes matureOrSuggestiveThemes violenceCartoonOrFantasy
         violenceRealisticProlongedGraphicOrSadistic violenceRealistic].each { |field| age[field]='NONE' }
      api.call('PATCH',"ageRatingDeclarations/#{declaration['id']}",{type:'ageRatingDeclarations',id:declaration['id'],attributes:age})
      report[:age_rating_declaration]=api.call('GET',"appInfos/#{info['id']}/ageRatingDeclaration")['attributes']
      report[:age_rating]=api.call('GET',"appInfos/#{info['id']}").dig('attributes','appStoreAgeRating')
      report[:updated] << 'Age questionnaire: private file messaging, no public content feed or objectionable built-in material'
    rescue => e
      report[:blocked] << "Age-rating verification: #{e.message}"
    end
    il=api.call('GET',"appInfos/#{info['id']}/appInfoLocalizations").find { |v| v.dig('attributes','locale')=='en-US' }
    if il
      attrs={subtitle:listing['subtitle'],privacyPolicyUrl:listing['privacyURL']}
      attrs[:name]=config['approved_store_name'] if config['approved_store_name']
      begin
        api.call('PATCH',"appInfoLocalizations/#{il['id']}",{type:'appInfoLocalizations',id:il['id'],attributes:attrs})
        report[:updated] << 'Subtitle and privacy URL'
        report[:updated] << "Store name: #{config['approved_store_name']}" if config['approved_store_name']
      rescue => e
        report[:blocked] << e.message
      end
    end
    api.call('GET','appCategories/LIFESTYLE')
    api.call('PATCH',"appInfos/#{info['id']}",{type:'appInfos',id:info['id'],relationships:{primaryCategory:{data:{type:'appCategories',id:'LIFESTYLE'}}}})
    report[:updated] << 'Lifestyle category'
  end
  begin
    detail=api.call('GET',"appStoreVersions/#{version['id']}/appStoreReviewDetail")
    if detail
      api.call('PATCH',"appStoreReviewDetails/#{detail['id']}",{type:'appStoreReviewDetails',id:detail['id'],attributes:{demoAccountRequired:false,notes:listing['reviewNotes']}})
      report[:updated] << 'Review notes; no login required'
      report[:review_contact_complete]=%w[contactFirstName contactLastName contactPhone contactEmail].all? { |f| !detail.dig('attributes',f).to_s.empty? }
    else
      report[:blocked] << 'Review contact details have not been supplied'
    end
  rescue => e
    report[:blocked] << "Review details: #{e.message}"
  end
  sets=api.call('GET',"appStoreVersionLocalizations/#{locale['id']}/appScreenshotSets")
  # Apple's API retains the APP_IPHONE_67 set identifier for the largest iPhone assets.
  set=sets.find { |v| v.dig('attributes','screenshotDisplayType')=='APP_IPHONE_67' }
  set ||= api.call('POST','appScreenshotSets',{type:'appScreenshotSets',attributes:{screenshotDisplayType:'APP_IPHONE_67'},relationships:{appStoreVersionLocalization:{data:{type:'appStoreVersionLocalizations',id:locale['id']}}}})
  existing=api.call('GET',"appScreenshotSets/#{set['id']}/appScreenshots")
  files=Dir[File.join(root,'release-assets/dear-tomorrow/app-store-*.png')].sort
  raise 'Expected six reviewed screenshots' unless files.length==6
  raise 'Existing screenshot set would exceed ten images; existing artwork was preserved' if existing.length+files.count { |p| !existing.any? { |x| x.dig('attributes','fileName')==File.basename(p) } }>10
  files.each do |path|
    name=File.basename(path); checksum=Digest::MD5.file(path).hexdigest
    item=existing.find { |v| v.dig('attributes','fileName')==name }
    if item && item.dig('attributes','sourceFileChecksum') && item.dig('attributes','sourceFileChecksum')!=checksum
      report[:blocked] << "Different existing screenshot preserved: #{name}"; next
    end
    item ||= api.call('POST','appScreenshots',{type:'appScreenshots',attributes:{fileName:name,fileSize:File.size(path)},relationships:{appScreenshotSet:{data:{type:'appScreenshotSets',id:set['id']}}}})
    state=item.dig('attributes','assetDeliveryState','state')
    if state=='AWAITING_UPLOAD'
      File.open(path,'rb') do |input|
        item.dig('attributes','uploadOperations').each do |op|
          uri=URI(op.fetch('url'))
          raise 'Non-HTTPS asset operation refused' unless uri.scheme=='https'
          input.seek(op.fetch('offset')); bytes=input.read(op.fetch('length'))
          raise 'Incorrect upload chunk size' unless bytes && bytes.bytesize==op.fetch('length')
          req=Net::HTTPGenericRequest.new(op.fetch('method'),true,true,uri)
          op.fetch('requestHeaders',[]).each { |header| req[header.fetch('name')]=header.fetch('value') }
          req.body=bytes
          response=Net::HTTP.start(uri.hostname,uri.port,use_ssl:true,open_timeout:20,read_timeout:90) { |http| http.request(req) }
          raise "Asset chunk failed for #{name}: HTTP #{response.code}" unless response.is_a?(Net::HTTPSuccess)
        end
      end
      item=api.call('PATCH',"appScreenshots/#{item['id']}",{type:'appScreenshots',id:item['id'],attributes:{uploaded:true,sourceFileChecksum:checksum}})
    end
    18.times do
      break if item.dig('attributes','assetDeliveryState','state')=='COMPLETE'
      break if item.dig('attributes','assetDeliveryState','state')=='FAILED'
      sleep(5);item=api.call('GET',"appScreenshots/#{item['id']}")
    end
    report[:screenshots] << {name:name,id:item['id'],state:item.dig('attributes','assetDeliveryState','state'),checksum:checksum}
  end
  report[:blocked] << 'Store name still requires owner decision' unless config['approved_store_name']
  report[:blocked] << 'Banking, W-9 and paid agreement eligibility require account-holder completion and recheck'
  report[:blocked] << 'Age rating, privacy questionnaire and storefront availability require final verification'
rescue => e
  report[:blocked] << e.message
ensure
  File.write(File.join(ENV.fetch('RUNNER_TEMP'),'dear-tomorrow-store-assets-status.json'),JSON.pretty_generate(report))
  puts JSON.pretty_generate(report)
end
