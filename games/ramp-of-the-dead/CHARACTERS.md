# Designing the characters

Everything you see walking, and every gun, is built in **`characters.js`**. Change that file only.
`game.js` animates whatever it finds there.

![Current characters](characters.png)

## How a model works

There are no 3D model or image files. A character is a list of simple shapes:

```js
// [shape, colour, x, y, z, width, height, depth, tilt, roll]
['ball', 0xe8a06c, 0, .82, 0, .27, .27, .19]
```

- **Shapes:** `ball`, `hi` (a smoother ball, for bosses), `tube`, `box`, `cone`.
- **Size:** `ball` and `hi` sizes are a radius, so .27 is .54 wide. A `box` size is its full width. For `tube` and `cone`, width and depth are a radius and height is the full height.
- **Position:** x is left/right, y is up, z is front/back. y = 0 is the floor for bodies.
- **Colour:** `0xRRGGBB`. Tilt and roll are in radians, and may be left out.

## What must stay the same

| Part | Faces | Joint at 0,0,0 | Size | Shapes, about |
|---|---|---|---|---|
| `heroBody` | -z, away from the camera | floor | 1.7 tall, .8 wide | 25 |
| `heroCape` | -z | top edge, hangs down | .6 long | 5 |
| `heroLeg` | -z | hip | .5 long | 4 |
| `guns` (7, in order) | barrel to -z | the grip | 1 long | 6 each |
| `zombieA`, `zombieB` | +z, towards the player | floor | 1.6 tall, .9 wide | 25 each |
| `zombieLeg` | +z | hip | .5 long | 4 |
| `boss(look)` returns `body`, `arm`, `leg` | +z | floor, shoulder, hip | 4.5 tall | 40, 10, 5 |

- Bodies have no legs, and boss bodies have no arms: those are separate so they can swing.
- Keep the names, the order of `guns`, and four boss looks.
- Hundreds of zombies are drawn at once on a phone, so stay near the shape counts.
- The game tints zombies to mark their type (red runners, green bombers, purple chair throwers), so keep their skin fairly light.
- The player sees the squad **from behind and above**. Put the detail on the back of the head, the shoulders and the cape.
- Use original characters. No real wrestlers, and no copied masks, logos or costumes.

## Check your work

Open `characters.html` in a browser to see every model turning. Open `index.html` to play.
Then run `node --check games/ramp-of-the-dead/characters.js`
and `python3 games/ramp-of-the-dead/tests/smoke.py`.
