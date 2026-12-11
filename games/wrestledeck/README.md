# WrestleDeck — working title

A standalone, offline iPhone wrestling collectible-card game for CTInteractive.
The owner has not selected a final title. This project is independent of
Ringside Card Clash: its roster, rules, save keys, native app identity, art and
coin economy are separate. Nothing here changes an existing app.

## Playable beta

- All 11 owner-specified wrestlers, four rarities, exact base stats and specials.
- Four common starter cards and 450 starting coins.
- One wrestler per 150-coin pack. Each pack independently rolls 60% Common,
  25% Rare, 12% Epic, 3% Legendary, then chooses uniformly within its rarity.
- Collect duplicates as additional copies; they do not inflate stats.
- Three unique owned wrestlers per lineup. Changes during a match apply to
  the following match, preserving the current match's original lineup.
- Three stat-comparison duels against AI. Each wrestler fights once. Select
  any base stat, or activate that wrestler's signature to use its boosted stat.
  Boosts multiply the base value and can exceed 100. Compare to two decimal
  places; identical scores draw the round. Most rounds won takes the match.
- The CPU's current contender and all base stats are visible before selection.
  Its signature has a 65% chance to activate when its boosted stat is challenged.
  The player's chosen signature always activates. These are beta design choices,
  separate from the owner's fixed roster and pack odds.
- Opponents are Common/Rare until three wins; afterward all rarities can enter.
- Wins award 100 coins, draws 60, losses 35. Rewards are collected once, after
  the third duel. The last 20 match results are retained.
- Original vector portraits for every wrestler, pack/reveal UI, sound effects,
  haptics in the native app, reduced-motion support and mobile navigation.
- Pack results save before reveal, and each completed duel saves immediately.
  Closing mid-match resumes at the next unplayed duel. Saved packs reopen on
  launch without another purchase. The iOS wrapper stores app-owned save files
  atomically in Application Support rather than relying on file-origin storage.
- No accounts, cash purchases, advertisements, tracking or multiplayer.

## Run and test

```sh
node --test games/wrestledeck/tests/engine.test.cjs
python3 games/wrestledeck/build.py
python3 -m http.server 8787 --directory games/wrestledeck
```

Open `http://localhost:8787/index.html` to play. The built file embeds all game
code and images and makes no external requests.

For browser tests, install the official Python Playwright package in an isolated
environment, install its Chromium browser, and run:

```sh
python3 games/wrestledeck/tests/browser_smoke.py
```

The test can use an installed browser via `CHROMIUM_EXECUTABLE`. Screenshots in
`review/` are test outputs, not required game resources.

## iPhone project and release status

- Project: `ios/WrestleDeck.xcodeproj`, shared scheme `WrestleDeck`.
- iPhone only, portrait, iOS 17+, version 1.0, build 1.
- Registered bundle ID: `com.ctnetworkstudios.wrestledeck`.
- App Store Connect app: `6846138242`, temporary store name `CT WrestleDeck`.
  The shorter working name was unavailable in App Store Connect.
- App icon: original opaque 1024px artwork; no third-party art or audio.
- Native local save bridge accepts only the game key and local main-frame
  messages. External navigation is blocked. No network permission is needed.
- Release workflow: `.github/workflows/wrestledeck-testflight.yml`, adapted
  from the existing iPhone signing setup. Web tests and unsigned iPhone archive
  must succeed before a manually requested signed upload.
- Signing reuses the existing `ringside-testflight` environment's named secrets;
  no secret values are stored in this project. The upload path provisions this
  game's own bundle and checks that its Apple app record exists.
- The app record and owner-only internal testing group have been created.
  Signed upload, Apple processing and build assignment are the remaining release
  steps. Automatic distribution is disabled for the internal testing group.
- The owner explicitly approved publishing this source and uploading to
  TestFlight. Source is on `work/standalone-wrestling-cards`, PR #87.
- The protected signing environment accepts releases from `main`. Merging with
  `[testflight]` in the commit message requests an upload after both verification
  jobs pass. Other source pushes run checks only; manual upload remains available.

## Verification completed December 11, 2026

Eight Node engine tests passed: complete roster preservation, rarity boundaries
and within-tier selection, atomic pack spending and duplicate counts, lineup
validation, exact signature math, round/reward restrictions, win/loss/draw
rewards, and save validation/resumption.

Chromium integration tests passed on the owner's Ubuntu server: collection
inspection, lineup replacement, pack purchase and reload recovery, a complete
match with reload mid-match, one-time reward collection, saved audio setting,
320/375/393/430px layouts, reduced-motion operation, insufficient coin handling,
zero external game requests, and the native persistence API with localStorage
unavailable. These tests do not substitute for an iPhone simulator/device run.

Plists, privacy manifest, asset JSON, app icon, project references, release
workflow YAML and all embedded shell blocks passed structural validation.
The native Swift source is adapted from the existing iOS wrapper. The new app's
unsigned Release archive passed on both the Xcode 27 runner and macOS runner.
The browser-test runner is pinned to Ubuntu 24.04 because the chosen Playwright
version does not support the newer Ubuntu 26.04 runner image.
