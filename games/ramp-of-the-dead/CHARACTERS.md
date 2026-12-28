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
