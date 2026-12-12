# Dear Tomorrow release tooling

These tools prepare owner-review assets and draft App Store metadata. They never submit an application for review or release it publicly.

`write-owner-review.py OUTPUT --source SHA --workflow-run ID` generates the feature inventory, testing report, security audit, device report, listing preview and owner summary. Supply the actual `--evidence` directory and optional Apple `--build-status`/`--listing-status` receipts. Missing evidence remains an open gate. Use `--archive-passed` only after inspecting the corresponding Mac result. The report never converts simulator checks into physical-device claims.

`make-dear-tomorrow-marketing.py SCREENSHOT_DIRECTORY OUTPUT_DIRECTORY` requires genuine simulator screenshots from the Capsule Duo verification workflow. It creates six 1320×2868 screenshot compositions, launch artwork, one 30-second landscape promo and three 15-second vertical promos. It validates video duration, dimensions and codec. The source screenshots remain unaltered within the artwork. Sample memories must be labeled; do not replace app screenshots with generated UI. The videos are marketing promotions, not App Store app-preview recordings.

`dear-tomorrow-store-assets.rb` verifies a processed version 1.0 build in the existing App Store Connect app before selecting it for the draft listing and uploading screenshots. It requires the existing Apple API credentials, committed listing JSON, final PNGs in `release-assets/dear-tomorrow/`, and `build.json` containing the actual verified Apple build ID. It preserves existing screenshot sets. An alternate App Store name is written only when an owner-approved `approved_store_name` is present.

`dear-tomorrow-store-listing.yml` is an inactive workflow template. Install it under `.github/workflows/` only after final screenshot assets and verified build configuration are ready. It uses the existing `ringside-testflight` environment and keeps the status report as evidence. Do not commit credentials.

The exact proposed App Store name was rejected as already used; no alternative has been approved yet. The last observed Paid Apps Agreement status was Pending User Info, with banking and W-9 required from the account holder. The configured US price is $4.99 with Apple automatic international equivalents. These observations do not establish commercial release eligibility.

Real iCloud service restore, beta 29.1 upgrade, recording/camera, biometric access, notifications, signed widgets, Messages/AirDrop and physical home-screen icon checks remain device gates. Simulator fixture tests cannot close them. Final review submission and public release require owner authorization.
