"""Make assets/voice.mp3 (ring announcer and crowd) and src/voice.js (where each line starts and ends).

Every voice is synthetic: the open Kokoro-82M speech model (Apache 2.0). Nobody was recorded or imitated.
Needs `pip install kokoro-onnx soundfile scipy`, ffmpeg, and kokoro.onnx and voices.bin from the
kokoro-onnx GitHub release `model-files-v1.0`.

    python tools/voices.py <folder holding kokoro.onnx and voices.bin>
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from kokoro_onnx import Kokoro
from scipy.signal import butter, fftconvolve, resample, sosfilt

ROOT = Path(__file__).resolve().parents[1]
SR = 24000
FOLDER = Path(sys.argv[1])
rng = np.random.default_rng(11)
kokoro = Kokoro(str(FOLDER / 'kokoro.onnx'), str(FOLDER / 'voices.bin'))
ANNOUNCER = kokoro.get_voice_style('am_fenrir') * .55 + kokoro.get_voice_style('am_onyx') * .45

# name: (text, speed, pitch) for the ring announcer; the bigger the moment, the slower the delivery
CALLS = {
    'vex': ('Crimson... Vex!', .72, .95), 'volt': ('Volt... Ace!', .70, .95), 'gold': ('Gold... Rush!', .70, .95),
    'king': ('The Iron... King!', .70, .93), 'jack': ('Gutter... Jack!', .70, .95), 'titan': ('Titan... Maul!', .68, .92), 'phantom': ('The... Phantom!', .70, .95),
    'i_vex': ('Leading the faction, the all-rounder!', .95, .96), 'i_volt': ('Leading the faction, the high flyer!', .95, .96), 'i_gold': ('Leading the faction, the powerhouse!', .95, .96),
    'i_king': ('Your reigning, world heavyweight champion!', .92, .96), 'i_jack': ('From the wrong side of town!', .95, .96),
    'i_titan': ('Three hundred and fifty pounds of trouble!', .95, .96), 'i_phantom': ('From parts unknown!', .92, .96),
    'title': ('This is the championship match!', .92, .96), 'cage': ('This... is a steel cage match!', .92, .96),
    'tag': ('This is a tag team match!', .95, .96), 'royal': ('This... is a battle royal!', .92, .96),
    'winner': ('Here is your winner!', .90, .96), 'new': ('And the new... world champion!', .85, .95), 'still': ('And still... world champion!', .85, .95),
    'reversal': ('Reversal!', 1.0, 1.0), 'tagin': ('Tag is made!', 1.05, 1.0), 'out': ('Eliminated!', 1.0, .98), 'wind': ('The king is not finished!', 1.0, .98),
}
COUNT = {'one': 'One!', 'two': 'Two!', 'three': 'Three!'}
# name: (text, speed, voices layered, spread in seconds, gain)
CROWD = {
    'c_vex': ("Let's go, Vex!", .95, 80, .05, 1), 'c_volt': ("Let's go, Volt!", .95, 80, .05, 1), 'c_gold': ("Let's go, Gold!", .95, 80, .05, 1),
    'c_awesome': ('This is awesome!', .92, 90, .05, 1), 'c_one': ('One!', .95, 70, .05, 1), 'c_two': ('Two!', .95, 80, .05, 1), 'c_three': ('Three!', .85, 90, .06, 1),
    'c_ooh': ('Ohhhh!', .70, 90, .12, 1), 'c_boo': ('Boooooo!', .62, 80, .22, 1), 'c_yeah': ('Yeahhh!', .75, 110, .16, 1),
}
VOICES = ['af_alloy', 'af_bella', 'af_jessica', 'af_nova', 'af_sarah', 'am_adam', 'am_echo', 'am_eric', 'am_fenrir', 'am_liam', 'am_michael', 'am_onyx', 'am_puck', 'bf_emma', 'bm_daniel', 'bm_george', 'bm_lewis']


def say(text, voice, speed):
    wave, rate = kokoro.create(text, voice=voice, speed=speed, lang='en-us')
    assert rate == SR
    loud = np.flatnonzero(np.abs(wave) > .012)
    return wave[max(0, loud[0] - 240):loud[-1] + 1800]


def pitch(x, k):
    return resample(x, int(len(x) / k))


def filt(x, kind, hz):
    return sosfilt(butter(2, hz, kind, fs=SR, output='sos'), x)


def hall(seconds, bright):
    n = int(seconds * SR)
    tail = rng.normal(size=n) * np.exp(-np.linspace(0, 6.5, n))
    tail[:int(.012 * SR)] = 0
    tail = filt(filt(tail, 'low', bright), 'high', 180)
    return tail / np.sqrt((tail ** 2).sum())


def wet(x, room, amount):
    y = fftconvolve(x, room)
    y[:len(x)] = y[:len(x)] * amount + x * (1 - amount * .5)
    y[len(x):] *= amount
    return y


def level(x, peak):
    x = np.tanh(x / np.abs(x).max() * 1.25)          # light limiting so quiet syllables carry on a phone speaker
    x = x / np.abs(x).max() * peak
    fade = int(.05 * SR)
    x[-fade:] *= np.linspace(1, 0, fade)
    return x


clips = {}
PA, BOWL = hall(1.3, 3400), hall(1.9, 2600)
for name, (text, speed, k) in CALLS.items():
    dry = filt(pitch(say(text, ANNOUNCER, speed), k), 'high', 140)
    clips[name] = level(wet(dry, PA, .20), .92)
for name, text in COUNT.items():
    clips[name] = level(wet(filt(say(text, 'am_eric', 1.0), 'high', 160), PA, .15), .95)

bank = {}
def crowd(text, speed, people, spread):
    takes = bank.setdefault((text, speed), [say(text, v, speed) for v in VOICES])
    size = int(np.median([len(t) for t in takes]))
    out = np.zeros(size * 2 + SR)
    for _ in range(people):
        one = resample(takes[rng.integers(len(takes))], int(size * rng.uniform(.94, 1.07)))
        start = int(abs(rng.normal(0, spread)) * SR)
        far = rng.uniform(.25, 1)
        out[start:start + len(one)] += filt(one, 'low', 1800 + 4200 * far) * far
    out = out[:np.flatnonzero(np.abs(out) > np.abs(out).max() * .02)[-1] + 1]
    return wet(out, BOWL, .75)


for name, (text, speed, people, spread, gain) in CROWD.items():
    clips[name] = level(crowd(text, speed, people, spread), .85 * gain)

# a loop of general noise: hundreds of shouts wrapped around a circle, so it never clicks when it repeats
n = 6 * SR
loop = np.zeros(n)
shouts = [t for text, speed in (('Yeahhh!', .75), ('Woooo!', .7), ('Ohhhh!', .7), ('Come on!', 1.0), ('Hey!', .9)) for t in [say(text, v, speed) for v in VOICES[::2]]]
for _ in range(420):
    one = resample(s := shouts[rng.integers(len(shouts))], int(len(s) * rng.uniform(.85, 1.25)))
    at = (rng.integers(n) + np.arange(len(one))) % n
    loop[at] += filt(one, 'low', rng.uniform(900, 3600)) * rng.uniform(.1, 1)
spectrum = np.fft.rfft(loop)
loop = np.fft.irfft(spectrum * np.fft.rfft(BOWL, n), n) * .8 + loop * .15
loop = loop / np.abs(loop).max() * .7

GAP = int(.12 * SR)
at, parts, table = GAP, [np.zeros(GAP)], {}
for name, x in clips.items():
    table[name] = [round(at / SR, 3), round(len(x) / SR, 3)]
    parts += [x, np.zeros(GAP)]
    at += len(x) + GAP
# the loop carries a little of itself on both sides so the encoder cannot spoil the seam
lead = int(.1 * SR)
table['bed'] = [round((at + lead) / SR, 3), round(n / SR, 3)]
parts += [loop[-lead:], loop, loop[:lead * 2]]
raw = np.concatenate(parts).astype(np.float32)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '56k', str(ROOT / 'assets/voice.mp3')], input=raw.tobytes(), check=True)
(ROOT / 'src/voice.js').write_text('// Made by tools/voices.py: start and length in seconds of every line in assets/voice.mp3.\nexport const VOICE=' + json.dumps(table, separators=(',', ':')) + ';\n')
print(f'{len(raw) / SR:.1f} seconds', {k: v[1] for k, v in table.items()})
