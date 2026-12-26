# Ramp of the Dead

A crowd-shooter for phone browsers. Drag to steer a luchador squad up an arena ramp,
grow it through number gates, swap weapons, grab power-ups, survive the hordes and beat the boss.

- Play: open `index.html` (no build step; the arrow keys or A/D also steer, P pauses).
- `characters.js`: every character and gun. See `CHARACTERS.md` to redesign them; `characters.html` shows them all.
- `game.js`: the game. Tuning is at the top, level layout is in `plot()`.
- `three.min.js`: three.js 0.128.0, MIT, see `THREE-LICENSE.txt`.
- Progress is kept in the browser's localStorage.
- `window.rampGame.step(1/60)` advances the simulation, for automated balance checks.

## iPhone app

`ios/` wraps the game as an offline portrait iPhone app, `com.ctnetworkstudios.rampofthedead`.
`build.py` inlines every file into the single page the app bundles. Saves go through a small
native bridge into Application Support.

`.github/workflows/ramp-of-the-dead-testflight.yml` tests and compiles each change. It signs and
uploads only from `main`, when run by hand with `upload` on or by a commit whose message contains
`[testflight]`. The App Store Connect app record must exist first.

Check locally: `python3 games/ramp-of-the-dead/tests/smoke.py` (needs Python Playwright).
