# Ringside Ramp

An arcade wrestling game, formerly Ramp of the Dead (folder, bundle ID and workflow keep the old name).
Lead a faction down the entrance ramp, grow it through gates, clear rival factions, then fight the
boss in the ring. Ten matches; the tenth is the championship.

- Controls: drag to steer, or tap a spot. Keyboard: arrows or A/D steer, X strikes (tap or hold the button on a phone), Space is the finisher, Escape pauses.
- `src/main.js`: the game, career, cameras and menus. Combat tuning is `RAMP`, `STRIKE` and `AUTO`; the level layout is in `setup()`.
- `src/arena.js`: the venue, ring, crowd and gates. `VENUES` sets the three arena tiers.
- `src/rig.js`, `src/moves.js`, `src/finisher.js`: IK poses, hand-authored moves and the three finishers (`FINS`, one per leader, each with its own path, poses and cameras).
- `assets/`: wrestlers and crowd. See `CHARACTERS.md`.
- `npm ci && npm run build` rebuilds `bundle.js` after changing `src/`. Commit both: the workflow fails if they differ.
- `python3 build.py` writes `dist/index.html`, the single offline page. Add `?fps=1` to see the frame rate, `?view=duo` or `?view=single` to force a layout.
- Progress is kept in the browser's localStorage under the same key as earlier builds.
- `window.ringsideRamp.step(1/60)` advances the simulation, for automated balance checks; `?cap=1` turns the live loop off.

Rendering is three.js 0.188 (MIT, see `THREE-LICENSE.txt`): PBR, image-based light, soft shadows, 4x MSAA HDR,
bloom, ACES tone mapping and a planar ramp reflection. If the frame rate drops, resolution falls first, then the reflection.

## iPhone app

`ios/` wraps the game as an offline iPhone app, `com.ctnetworkstudios.rampofthedead`.
`build.py` inlines every file into the single page the app bundles. Saves go through a small
native bridge into Application Support.

`.github/workflows/ramp-of-the-dead-testflight.yml` tests and compiles each change. It signs and
uploads only from `main`, when run by hand with `upload` on or by a commit whose message contains
`[testflight]`. The App Store Connect app record must exist first.
Run it by hand with `inspect_latest` on to read Apple's status for the newest build without uploading.
Each upload is then given to the internal tester group; `distribute_latest` does that for a build already uploaded.

Check locally: `python3 games/ramp-of-the-dead/tests/smoke.py` (needs Python Playwright). Name checks to run only those, for example `smoke.py career`.
