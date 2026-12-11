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
- [ ] Confirm product pricing with owner; no purchase or subscription promises until implemented and tested.
- [ ] Signed release candidate accepted in App Store Connect, internal TestFlight reviewed by owner; submit for review only after gates pass.

Bundle ID remains `com.ctnetworkstudios.capsuleduo`; do not create a new app record or modify existing capsule format. Feature branches matching `feature/capsule-duo*` run archive and simulator checks; merging to main automatically builds and uploads a private TestFlight beta. A successful archive is not a substitute for device testing.
