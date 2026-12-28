#!/usr/bin/env bash
# Builds assets/audio from the WAV masters of the design pack: tools/audio.sh <pack folder>
# Music is cut just past its loop point (see src/tracks.js); the effects reel is cut at the boundaries measured in its waveform.
set -euo pipefail
P=$1; A="$(cd "$(dirname "$0")/.." && pwd)/assets/audio"; T=$(mktemp -d); mkdir -p "$A"
enc(){ ffmpeg -v error -y -i "$P/$1" -t "$3" -ac 2 -ar 44100 -c:a libmp3lame -b:a "$4" -map_metadata -1 -write_xing 0 "$A/$2.mp3"; }
while read -r n d; do enc "entrance_music/$n.wav" "$n" "$d" 128k & done <<<'gold 18.7
jack 15.1
king 17.2
phantom 14.7
titan 14.5
vex 11.3
volt 13.6'
wait
enc game_audio/Ringside_Ramp_Main_Theme.wav main 23.3 128k
enc game_audio/Ringside_Ramp_Crowd_Ambience.wav crowd 20 96k
# name start length fade-out
while read -r n s d f o; do ffmpeg -nostdin -v error -y -ss "$s" -t "$d" -i "$P/game_audio/Ringside_Ramp_SFX_Audition.wav" -af "afade=t=in:d=0.004,afade=t=out:st=$o:d=$f,apad=pad_dur=0.25" -ar 44100 -ac 2 "$T/$n.wav"; echo "file $T/$n.wav" >> "$T/l"; done <<'L'
punch 0.0 0.55 0.2 0.35
slam 2.96 1.5 0.4 1.1
bell 5.94 0.8 0.3 0.5
power 13.7 1.15 0.12 1.03
finisher 14.9 3.1 1.2 1.9
menu 19.42 0.2 0.05 0.15
victory 21.0 1.4 0.3 1.1
L
ffmpeg -v error -y -f concat -safe 0 -i "$T/l" -c:a libmp3lame -b:a 128k -write_xing 0 "$A/sfx.mp3"
rm -r "$T"
