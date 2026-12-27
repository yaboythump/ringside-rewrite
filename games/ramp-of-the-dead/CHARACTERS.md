# Ringside Ramp — original roster and mobile layout

The game retains the existing offline Three.js renderer and iOS bundle identifier;
this branch replaces the zombie theme with original wrestling characters.
No external character assets, real wrestler likenesses, copied masks or logos.

## Procedural models

`characters.js` defines three playable faction leaders (Crimson Vex, Volt Ace,
Gold Rush), four giant opponents (The Iron King, Gutter Jack, Titan Maul, The
Phantom), and two rival types. A model comprises vertex-coloured shapes
`[shape, colour, x, y, z, width, height, depth, pitch, roll]`. Supported primitives
are ball, box, tube and cone. Body is rooted at the floor; arms and legs have
independent shoulder/hip pivots. All models face -Z and rotate for opponents.
The model builder merges shapes; body, arms and legs animate independently.
Keep recognizable large back markings, readable colors and distinct silhouettes.
The playable formation has a cap on rendered fighters, smaller than its logical
maximum, to keep the draw budget predictable.

## Match flow

- The ramp is a distinct simulation phase. Players steer across recruit and power
  gates, auto-clash with rival factions, and build their finisher charge.
- The boss waits in the ring with full health while the faction is on the ramp.
  Reaching the ring triggers an entrance, then the bell and the interactive fight.
- The career is ten matches. Nine wins earn the tenth, the championship against
  The Iron King, who appears nowhere else. Defeats don't advance the record.
  Winning the championship unlocks title defense.
- Rivals charge up the ramp at the faction. The boss paces before the bell, then
  stalks, jabs and charges.
- The boss marks a red circle before each slam; steer out of it. A decided match
  is saved at once, then the knockout and three-count play before the menu.
- Duo uses one renderer and two scissored viewports: the upper camera faces the
  stage, so the faction runs down towards the ring, which stays visible below. A compact mode shows one view at a time.
- Auto uses the Duo layout when the shorter side is at least 560pt (the inner
  display is about 626x890, the outer 466x678); or select Duo or Single.
  The physical hinge position/pose and device performance must still be checked
  on a real iPhone Duo. The native wrapper supports landscape and portrait.
- A new local/native save key, ringside-ramp-v1, preserves the original game's
  saved data. The same app bundle and TestFlight workflow are retained.

## Verify

```
node --check games/ramp-of-the-dead/characters.js
node --check games/ramp-of-the-dead/game.js
python3 games/ramp-of-the-dead/tests/smoke.py
python3 games/ramp-of-the-dead/build.py /tmp/ringside-ramp.html
```

Open the built single-file preview offline. There is no network dependency.
