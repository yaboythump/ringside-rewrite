# Wrestlers

Three leaders (Crimson Vex, Volt Ace, Gold Rush), four bosses (The Iron King, Gutter Jack, Titan Maul,
The Phantom) and two rival factions (Red Corner, Steel Syndicate). Recruits are re-dyed Volt and Gold models.
Costumes follow the project's roster design pack. The King's mantle and belt are separate parts, shown only at his entrance (the belt also in the title celebration).
All designs are original: no real wrestler likenesses, copied masks or logos.

`tools/` holds the offline scripts that made `assets/`; the game build does not use them.

- `human.py`, `char.py`, `build.py`: body shaping, painting and export.
- `roster.py`, `bosses.py`, `extras.py`: each wrestler's body mix, gear, paint and hair. Edit here to redesign one.
- `opt.mjs`: compression and the two distance models. `atlas.js`: the crowd sheet.

They need Python with `bpy`, `numpy`, `scipy` and `pillow`, the MPFB2 data (path set in `human.py`), and Node with
`@gltf-transform/*`, `meshoptimizer` and `sharp`.

## Sources and licences

| Asset | Source | Licence |
|---|---|---|
| Body base mesh, shape targets, rig, skin weights, face masks | MakeHuman / MPFB2 data (from the `anny` 0.6.2 package) | CC0 1.0 |
| Sculpts, gear, belt, hair, painted textures, moves, arena, crowd cards, interface | Original | Project |
| three.js 0.188, including the bundled meshoptimizer decoder | three.js and meshoptimizer authors | MIT |
| Lilita One | Google Fonts | SIL OFL 1.1 |
| Ring announcer and crowd voices (`assets/voice.mp3`, made by `tools/voices.py`) | Synthetic speech from the Kokoro-82M model; nobody was recorded or imitated | Apache 2.0 |
| Entrance music, main theme, crowd ambience and effect cues (`assets/audio/`) | Ringside Ramp Complete Roster Design Pack, supplied by the project owner | Project |
| Remaining impact sounds and fallback themes | Original, synthesised in `src/sound.js` | Project |

Nothing was purchased.

## December 28 Character Resculpt

The seven named wrestlers are rebuilt by `tools/resculpt.py` from individual CC0 body target blends, new contour sculpts and revised materials. The new shapes preserve the game's existing joint names, weighted skin and nominal height. The old GLBs are not used as input. Faces, necks, shoulders, torsos, limbs, skin and costume relief are generated anew. Vex and Phantom have new mask panels; Volt, Jack and King have new hair shape and materials. The rebuild uses soft geometry-derived occlusion for these models instead of the older hard painted muscle shading. This is an original art-directed game mesh implementation, not a photogrammetric reproduction of the concept boards.

From the game root, unpack the CC0 MPFB2 data at `an/anny/data/mpfb2` (the anny 0.6.2 wheel), install numpy/scipy/Pillow, and run:

```sh
mkdir -p out
RR_RES=1536 python tools/resculpt.py vex volt gold jack titan phantom king
# Run tools/opt.mjs from an environment with @gltf-transform/*, meshoptimizer and sharp:
RR_INPUT=/absolute/game/out RR_OUTPUT=/absolute/game/assets node tools/opt.mjs vex:2048 volt:2048 gold:2048 jack:2048 titan:2048 phantom:2048 king:2048
```
