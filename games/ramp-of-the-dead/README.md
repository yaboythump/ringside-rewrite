# Ramp of the Dead

A crowd-shooter for phone browsers. Drag to steer a luchador squad up an arena ramp,
grow it through number gates, break barrels, clear zombie hordes and beat the boss.

- Play: open `index.html` (no build step; the arrow keys or A/D also steer, P pauses).
- `game.js`: tuning constants are at the top, level layout is in `plot()`.
- `three.min.js`: three.js 0.128.0, MIT, see `THREE-LICENSE.txt`.
- Progress is kept in the browser's localStorage.
- `window.rampGame.step(1/60)` advances the simulation, for automated balance checks.
