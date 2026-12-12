"""Write evidence-based owner reports; absence of evidence remains an open gate."""
import argparse, json
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo

p=argparse.ArgumentParser()
p.add_argument('output');p.add_argument('--evidence');p.add_argument('--build-status');p.add_argument('--listing-status')
p.add_argument('--source',required=True);p.add_argument('--workflow-run',required=True);p.add_argument('--archive-passed',action='store_true')
a=p.parse_args();out=Path(a.output);out.mkdir(parents=True,exist_ok=True)
root=Path(__file__).resolve().parents[1]
listing=json.loads((root/'apps/capsule-duo/release/listing.json').read_text())
def load(path): return json.loads(Path(path).read_text()) if path and Path(path).exists() else {}
build=load(a.build_status);metadata=load(a.listing_status)
evidence=Path(a.evidence) if a.evidence else out/'screenshots'
test=load(evidence/'selftest.json')
confirmed=build.get('processing_state')=='VALID' and build.get('marketing_version')=='1.0' and build.get('internal_build_state')=='IN_BETA_TESTING'
beta=f"1.0 ({build.get('version')}) — VALID, internal {build.get('internal_group')} group, IN_BETA_TESTING" if confirmed else 'Version 1.0 upload unconfirmed. Latest previously verified beta: 0.1 (29.1).'
stamp=datetime.now(ZoneInfo('America/New_York')).strftime('%B %d, %Y, %I:%M %p Eastern')
run=f'https://github.com/yaboythump/ringside-rewrite/actions/runs/{a.workflow_run}'
def write(name,text): (out/name).write_text(text.strip()+'\n')

features=[
('Startup','Native midnight-purple launch screen and production envelope icon. No startup audio.'),
('First launch','Branded welcome with a subtle fade that respects Reduce Motion.'),
('Home dashboard','Personal greeting, four creation/Vault actions, upcoming memories, statistics and scenic artwork.'),
('Create capsule','Titles, letters, voice/video, photographs, dates, Open When and persistent local drafts.'),
('Voice recording','AAC recording, waveform, playback and preview; ten-minute limit. Hardware/permission tests pending.'),
('Written letter','Letters and photo-only memories seal without a recording; oversized text is rejected before saving.'),
('Video recording','System camera capture and in-app AVPlayer preview; ten-minute limit. Hardware tests pending.'),
('Photographs','System photo picker, up to eight resized attachments, local protected storage.'),
('Opening date','Custom dates, presets, absolute-date reminders and live countdowns; device-clock enforcement.'),
('Open When','Named conditions and explicit confirmation that the moment has arrived.'),
('Seal and send','Sealing motion and iOS sharing of a readable .dtcapsule package; no hosted delivery service.'),
('Upcoming deliveries','Home/Scheduled collections for future, overdue and condition-based memories.'),
('Capsule details','Sealed/opened views with dates, letters/media/photos and confirmed deletion.'),
('Envelope opening','Envelope/clock artwork and seal-opening motion; Reduce Motion handling.'),
('Memory Vault','Title search and All/Sealed/Opened filters.'),
('Delivered messages','Opened-memory browsing and counts. “Delivered” statistics reflect opened capsules.'),
('Guided prompts','Built-in writing prompts, annual-reflection prompt and reply prompt.'),
('Replies and threads','Reply composer and ancestry-based conversation threads with cycle protection.'),
('Settings/profile','Optional local first name; reminders, storage, protection, backup, widget guidance and support.'),
('Face ID','Device-owner authentication with passcode fallback and modal/background privacy cover; hardware tests pending.'),
('iCloud backup/restore','Private container, serialized copy, staged restore and persisted deferred deletion; real service tests pending.'),
('Widgets','Home and accessory countdown widgets with generic dates/counts; multiple-arrival and legacy-summary handling.')]
write('Feature_Inventory.md','# Dear Tomorrow 1.0 — feature inventory\n\nImplementation inventory; it does not certify physical-device behavior.\n\n| Feature | Implemented behavior |\n| --- | --- |\n'+''.join(f'| {x} | {y} |\n' for x,y in features))

checks='\n'.join('- '+s for s in test.get('passed',[])) or '- No completed in-app test report was supplied.'
screens=sorted(x.name for x in evidence.glob('*snapshot-2.png')) if evidence.exists() else []
write('Functional_Test_Report.md',f'''# Dear Tomorrow 1.0 — functional testing

Generated {stamp}. Source `{a.source}`. [Workflow evidence]({run}).

Unsigned Release archive and production parser/legacy JSON regressions: {'passed' if a.archive_passed else 'not confirmed by this report'}.

In-app isolated lifecycle suite: {'passed' if test.get('success') is True else 'not passed/confirmed'}. Failure: {test.get('failure') or ('none reported' if test else 'report unavailable')}.

Completed checks from the actual suite:

{checks}

Genuine completed second-capture screenshots found: {len(screens)}.

{', '.join(screens) or 'No completed captures supplied. Native fallback images are diagnostic and are not final marketing screenshots.'}

Parser fixtures cover roundtrip, all truncated prefixes, trailing bytes, oversized manifests, excessive entry counts, legacy capsule decoding and date-lock semantics. In-app fixtures exercise written sealing, Open When opening, export/import, duplicate detection, malformed/missing media rejection, reload, failed-save preservation, actual local backup-file helpers, widget boundaries and deletion. Only checks listed as completed above are passed runtime checks.

Local backup fixtures cannot prove iCloud upload/download, quota/conflict handling, reinstall or second-device recovery. A real beta 29.1 upgrade, camera/microphone, biometrics, Messages/AirDrop, notification delivery and signed widgets remain open. No user memories were used as disposable fixtures.

Earlier simulator freezes were sampled in run 48978060918. The main thread was blocked in notification-service synchronous XPC from refreshReminders. Current code moves this work to a serial utility queue and skips notification APIs in demo sessions. A source fix is not a passed runtime test without the evidence above.
''')

write('Privacy_Security_Audit.md','''# Dear Tomorrow 1.0 — privacy and security audit

Scope: release-source audit and the accompanying test evidence. This is not an independent penetration-test certification.

## Identity, storage and compatibility

The existing bundle com.ctnetworkstudios.capsuleduo, app record 6840224189, signing team, app group and iCloud container are preserved. Capsule JSON and DTCAPSULE1 encoding are retained. Optional isWritten and widget-summary fields preserve older decoding. No destructive migration is introduced. A real upgrade from beta 29.1 remains unverified.

New capsule manifests/media, drafts, incoming files and outgoing packages use iOS complete file protection. Temporary camera copies are protected immediately after copying. Widget summaries use protection until first device authentication so widgets can read generic counts/dates. This does not certify historical file attributes on older memories. Drafts stay local and are excluded from app-managed iCloud backup.

Sealing copies a recording and commits a new manifest before discarding the draft; failed writes roll back only the new folder. Manifest-size validation prevents saving text that the loader would later reject. Storage errors surface to the user. Corrupt legacy files are preserved rather than overwritten.

## Access and shared files

Face ID uses Apple's device-owner authentication with passcode fallback. A view gate hides underlying content and a separate privacy window covers modal/background states after a real app window exists. Hardware failure/cancellation, app-switcher and modal behavior still need testing. No biometric template is handled by app code. Opening dates use application logic and the device clock, not cryptographic time locks.

Imports are bounded to 512 MiB, manifests to 1 MiB and package entries to 64. Parser checks include truncation, bounds and trailing bytes. Known contiguous photo names, consistent photo counts and a single declared recording are required. Image dimensions are bounded and images/audio/video validated with system decoders. Missing media, duplicate names, invalid media and malformed manifests are rejected. Duplicate imports retain origin identity and partial imports roll back. Export streams one-MiB chunks in the existing format and requires expected media. Share completion cleans the temporary outbox.

Exported files are readable outside the app. No end-to-end encrypted or tamper-proof sharing is claimed. A destination or recipient may retain copies, which local deletion cannot erase. No hosted or guaranteed future delivery service exists. Messages/AirDrop and recipient-device tests remain open.

## Backup and deletion

Private iCloud backup is optional and enabled by default, using the user's Apple Account/storage. File operations are serialized; failures do not produce false success. Restore validates manifests and expected files, stages a complete copy and moves it into place without overwriting an existing local memory. Corrupt backups are preserved. Deletions persist in a local queue before cloud work and replay before backup/restore; account changes invalidate cached paths.

Uninstalling before reconnection can lose the deletion queue, and other devices or shared copies may retain memories. Local fixture roundtrips do not verify the iCloud service. Same-account reinstall, second-device restoration, quota, offline and conflict behavior remain release gates.

## Permissions, reminders and transcription

Microphone/camera are optional; writing remains available without them. The system photo picker supplies selected images. Speech recognition requires authorization and on-device support, requests on-device processing and does not fall back to remote recognition. A timeout bounds stalled transcription tasks. Actual device/language and denied-permission behavior remain unverified.

Capsule notifications use generic text, and widgets render no sender or personal title, including cached older summaries. Future-date summaries support multiple arrivals. Absolute UTC reminder components preserve the intended instant across time zones. Notification-service IPC is serialized away from the main thread so a stalled service cannot freeze the UI; iOS still controls delivery. Annual reminders reveal the chosen occasion in generic wording. Physical reminders and signed widgets require testing.

## Tracking, declarations and public policy

Source inspection found no advertising/analytics/tracking SDK, custom payment system or CTNETWORK capsule backend. Apple handles the paid download and optional iCloud service. The privacy manifest declares no tracking/collection and documents app-preference/file-metadata access reasons. This does not replace the live App Store privacy questionnaire.

The public policy describes local data, default-enabled optional backup, drafts, readable shared files, on-device speech, permissions, widget summaries and queued deletion. Website hosting may process ordinary access logs; voluntary support email is processed by CTNETWORK Studios and the email provider. Support: Ctwonderworks@gmail.com. No absolute permanence promise is made.
''')

gates=['Real beta 29.1 upgrade with existing memories, without deleting the app','Real microphone/camera capture, playback, interruption and permission denial','Face ID/passcode failure/cancel, modal protection and app-switcher privacy','Messages/AirDrop and another recipient device','Allowed/disabled notifications, annual reminders, time zones and overdue delivery','Signed home/lock widgets: install, updates, empty and locked states','iCloud upload, unavailable/quota behavior, reinstall and second-device recovery','Small and large displays, keyboard, navigation, VoiceOver and contrast','Actual iPhone home-screen icon and cold start']
write('Device_Compatibility_Report.md','# Dear Tomorrow 1.0 — device compatibility\n\nThe existing project targets iPhone on iOS 17 and later; this is a deployment setting, not proof that every OS/device was tested. Genuine simulator captures in the testing report identify exercised layouts. Duo landscape/fake-fold flags test layout and do not certify physical hinge hardware. Largest Dynamic Type capture does not certify VoiceOver or the whole interface. Reduce Motion has source handling; hardware confirmation remains open.\n\nPhysical/unverified gates:\n\n'+'\n'.join('- '+s for s in gates))

write('App_Store_Listing_Preview.md',f'''# Dear Tomorrow — App Store listing preview

Draft copy, not a published listing. The exact store name was rejected as already used. An owner-selected variant and Apple acceptance remain pending. In-app branding stays Dear Tomorrow.

Subtitle: {listing['subtitle']}

Promotional text: {listing['promotionalText']}

Category: Lifestyle. Business model: $4.99 USD one-time App Store download, all features included, no subscription/advertising/IAP/account. Manual release control. Capsule count is limited by device storage; recordings, photographs and shared-file limits apply.

## Description

{listing['description']}

## Keywords

{listing['keywords']}

## Release notes

{listing['releaseNotes']}

## Review notes

{listing['reviewNotes']}

## URLs and account gates

Product: {listing['marketingURL']}

Support: {listing['supportURL']}

Privacy: {listing['privacyURL']}

Terms: https://66-179-191-248.sslip.io/dear-tomorrow/terms.html

Contact: Ctwonderworks@gmail.com. These server-address pages are functional; branded-domain routing is outstanding. No public App Store link is available.

Last observed pricing: $4.99 USD with Apple automatic equivalents for 175 storefronts. Live receipt: {json.dumps(metadata.get('pricing',{}))}. Pricing alone does not confirm storefront availability or sale eligibility. Last observed Paid Apps Agreement: Pending User Info, banking and W-9 required from the account holder. Review contact, privacy and applicable compliance declarations require verification. No agreements or financial details were entered on the owner's behalf.

Draft metadata receipt updates: {json.dumps(metadata.get('updated',[]))}

Draft metadata blockers: {json.dumps(metadata.get('blocked',[]))}
''')

write('Owner_Review.md',f'''# Dear Tomorrow 1.0 — owner review

Generated {stamp}. Source `{a.source}`. [PR 89](https://github.com/yaboythump/ringside-rewrite/pull/89). [Workflow]({run}).

**TestFlight:** {beta}

**Verdict: not ready for commercial release.** Device recovery/privacy tests and account/listing gates remain open even if the simulator suite and TestFlight processing pass. No review submission or public launch has occurred.

When a confirmed new build is available, open the existing app in TestFlight and update it in place. Do not delete the beta or its memories. Verify a backup first. A public TestFlight invitation URL is not assumed; the existing internal Me group is used.

Review the feature inventory, functional report, privacy/security audit, device report, draft listing and genuine screenshots included with this package. Marketing artwork/videos use native app screenshots and sample memories; they are prelaunch materials, not App Store app-preview recordings. Any absent deliverable remains incomplete.

The launch price is a one-time $4.99 USD download. The account holder must complete banking/tax/agreement requirements. An available App Store listing-name variant is still needed, as is branded-domain routing and verification of remaining App Store declarations/contact/storefront fields. Final review submission and public release require your authorization after these gates are closed.
''')
print(json.dumps({'reports':sorted(x.name for x in out.glob('*.md')),'confirmed_testflight':confirmed,'selftest_success':test.get('success'),'completed_screenshots':len(screens)}))
