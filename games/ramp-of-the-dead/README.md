# Ringside Ramp

An arcade wrestling game, formerly Ramp of the Dead (folder, bundle ID and workflow keep the old name).
Lead a faction down the entrance ramp, grow it through gates, clear rival factions, then fight the
boss in the ring. Ten matches; the tenth is the championship.

- Play: open `index.html` (no build step; the arrow keys or A/D also steer, X strikes, Space is the finisher, Escape pauses).
- `characters.js`: every wrestler. See `CHARACTERS.md` to redesign them; `characters.html` shows them all.
- `game.js`: the game. Tuning is at the top, level layout is in `setupLevel()`.
- `three.min.js`: three.js 0.128.0, MIT, see `THREE-LICENSE.txt`.
- Progress is kept in the browser's localStorage.
- `window.ringsideRamp.step(1/60)` advances the simulation, for automated balance checks.

## iPhone app

`ios/` wraps the game as an offline iPhone app, `com.ctnetworkstudios.rampofthedead`.
`build.py` inlines every file into the single page the app bundles. Saves go through a small
native bridge into Application Support.

`.github/workflows/ramp-of-the-dead-testflight.yml` tests and compiles each change. It signs and
uploads only from `main`, when run by hand with `upload` on or by a commit whose message contains
`[testflight]`. The App Store Connect app record must exist first.
Run it by hand with `inspect_latest` on to read Apple's status for the newest build without uploading.
Each upload is then given to the internal tester group; `distribute_latest` does that for a build already uploaded.

Check locally: `python3 games/ramp-of-the-dead/tests/smoke.py` (needs Python Playwright).
