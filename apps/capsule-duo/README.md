# Dear Tomorrow (formerly Capsule Duo)

A private personal time-capsule app for iPhone, including fold-aware layouts on supported iPhone Duo devices.

Create voice, video or written messages with photos; choose a date or an "Open when..." moment; and revisit memories in the vault. The app supports reminders, guided prompts, replies, Face ID, transcripts, optional private iCloud backup and countdown widgets. Send a capsule file through Messages, AirDrop or email; the recipient imports it using Dear Tomorrow. There is no hosted delivery service or account system.

## Privacy and limitations

- Capsules are stored on-device; optional iCloud backup uses the user's own iCloud container. No Dear Tomorrow server.
- Opening dates are enforced by the app UI using the device clock, not cryptographic time locks. Exported capsule packages are readable outside the app; share only with trusted recipients. Do not advertise tamper-proof or end-to-end encrypted delivery.
- Notification delivery depends on OS permissions and settings; Face ID is an optional app access control, not a separate encryption mechanism.
- Speech recognition permissions and processing behavior must be verified before finalizing App Store privacy disclosures.

## Release candidate gates

- [ ] Test on standard iPhone and Duo: portrait, landscape, safe areas, Dynamic Type and VoiceOver.
- [ ] Compare real screenshots with the approved midnight-purple, champagne-gold and ivory design.
- [ ] Verify voice, written and video capsules; photos; sealing, countdown and opening; replies; Face ID and permission denial.
- [ ] Verify valid, malformed and duplicate shared files; sender and recipient experience.
- [ ] Verify notification timing, expired capsules and date changes; iCloud backup, restore and deletion; widget refresh.
- [ ] Verify saved capsules survive upgrade from build 29.1 without migration loss.
- [ ] Confirm accurate privacy policy and support URLs, App Store privacy questionnaire, age rating, screenshots and listing metadata.
- [x] Owner model: $4.99 USD one-time App Store download; no free tier, subscription, ads, IAP or account. Apple price schedule configured with automatic international equivalents.
- [ ] Account holder completes banking and W-9; Paid Apps Agreement currently pending user info.
- [ ] Signed release candidate accepted in App Store Connect, internal TestFlight reviewed by owner; submit for review only after gates pass.

Bundle ID remains `com.ctnetworkstudios.capsuleduo`; do not create a new app record or modify existing capsule format. Feature branches matching `feature/capsule-duo*` run archive and simulator checks; merging to main automatically builds and uploads a private TestFlight beta. A successful archive is not a substitute for device testing.


## Version 1.0 implementation update

The existing app now includes letter/photo capsules without audio, persistent local drafts,
streamed shared-file exports, bounded and validated imports, generic private reminders,
privacy-safe widget summaries, app-switcher protection above modal screens, title search
and Vault filters, local storage reporting, and the approved purple/gold visual direction
with production sunrise and envelope assets. Original bundle, iCloud container, app group
and saved capsule format are preserved; the optional `isWritten` field is backward compatible.

Support: Ctwonderworks@gmail.com. Product/support/privacy/terms source is in `website/`.
The deployed server-address URLs are recorded in `release/listing.json`; branded-domain
routing is still outstanding. Apple rejected the exact proposed store name as already used.
Do not claim the listing name is reserved or release-ready.

The Mac workflow runs the production package parser against malformed input and legacy JSON.
It also launches an isolated simulator lifecycle test and captures genuine app screens on
Duo and standard iPhone simulators. Only `VALID` processing plus verified internal Me group
availability qualifies as a confirmed TestFlight upload. App Store listing changes remain
drafts with manual release control. No review submission or public launch is authorized.

A physical device is still required to validate real recording/camera permissions, biometrics,
Messages/AirDrop, notification delivery, signed widgets, iCloud upload and restoration after
reinstall/on another device, and upgrading real saved memories from beta 29.1. Simulator
fixture roundtrips are not a substitute for those tests.
