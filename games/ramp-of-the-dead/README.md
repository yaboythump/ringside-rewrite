# Ringside Ramp

An arcade wrestling game, formerly Ramp of the Dead (folder, bundle ID and workflow keep the old name).
Lead a faction down the entrance ramp, grow it through gates, clear rival factions, then fight the
boss in the ring. Ten matches; the tenth is the championship.
Special matches (tag team, steel cage, battle royal) pay credits and never change the career.

- Controls: drag to steer, or tap a spot. Keyboard: arrows or A/D steer, X strikes (tap or hold the button on a phone), C is the middle button (charge on the ramp; grapple, counter, jump, pin, hold or throw out, whichever fits), T tags, Space is the finisher, Escape pauses.
- `src/main.js`: the game, career, cameras and menus. Combat tuning is `RAMP`, `STRIKE` and `AUTO`.
  A boss at 35% health or less can be pinned while down (`PINNABLE`). The counter window is `COUNTER` seconds. Boss attacks are in `ATK` and `SIG`, match types in `TYPES`.
- `src/ramp.js`: the ramp run, laid out afresh each time: gates (good, trap and shuffling), obstacles, and rival packs. `packSize` sets how many rivals come, `CHARGE` in `main.js` the timing window, and `START`/`END` in `arena.js` the length.
- `src/arena.js`: the venue, ring, crowd and gates. `VENUES` sets the three arena tiers.
- `src/rig.js`, `src/moves.js`, `src/finisher.js`: IK poses, hand-authored moves and the three finishers (`FINS`, one per leader, each with its own path, poses and cameras).
- `src/bossfin.js`: the four boss finishers (`BOSSFIN`) and each wrestler's effect colour (`STYLE`). One plays only when a boss's signature attack has connected (the King: every second slam); the warning, dodge, counter and damage stay those of the attack.
- `src/grabs.js`: the grapple throws. `src/props.js`: walkout stage, cage, steel chair and danger zones.
- `src/sound.js`: music, crowd and effects, with separate volumes for music, crowd, impacts, announcer and menu. `src/tracks.js` holds the loop points and effect cues for `assets/audio`, made by `tools/audio.sh` from the design pack's WAV files. The note patterns in `sound.js` play only if a track cannot be read. `src/voice.js` indexes the lines in `assets/voice.mp3`; `tools/voices.py` makes both.
- `assets/`: wrestlers, crowd, music and voices. See `CHARACTERS.md`.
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

### Broadcast commentary and effects
The offline game includes 20 original ElevenLabs lines by Tasha (play-by-play) and Malik (color), plus 12 newly generated ring and arena effects. The commentary responds to real gameplay transitions, gates, charges, counters, dodges, signature moves, pin attempts, and results; critical events take priority and repeated calls are throttled. Announcer counts retain priority. The existing voice volume and mute controls also control commentary, while effects use the existing impact and menu buses. The seven entrance tracks, ring announcer and crowd beds remain unchanged.

The packed audio cue sheets are in `src/commentary.js`; provider, dialogue and effect prompts are recorded in `assets/audio/elevenlabs_manifest.json`. Both sprites are bundled into the offline HTML by `build.py`. No credentials or network speech synthesis are used on the phone.
