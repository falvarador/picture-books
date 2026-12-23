"""Render the subtle voice-first soundtrack for El arbol, el ave y el rio using Blender's bundled NumPy and Audaspace.
Run from the project root: blender -b --factory-startup --python-exit-code 1 --python tools/audio/render-arbol.py
"""
from pathlib import Path
import aud
import numpy as np

OUT = Path(__file__).resolve().parents[2] / 'public/assets/el-arbol-el-ave-y-el-rio/audio'
RATE = 32000
TAU = 2 * np.pi
rng = np.random.default_rng(918)
OUT.mkdir(parents=True, exist_ok=True)


def clock(duration):
    return np.arange(round(RATE * duration)) / RATE


def track(duration):
    return np.zeros((round(RATE * duration), 2))


def mix(bus, start, mono, level, pan=0):
    offset = round(start * RATE)
    n = min(len(mono), len(bus) - offset)
    if n > 0:
        bus[offset:offset+n] += level * mono[:n, None] * np.sqrt([1-pan, 1+pan])


def air(t, low, high):
    f = np.fft.rfftfreq(len(t), 1/RATE)
    spectrum = np.fft.rfft(rng.normal(size=len(t)))
    spectrum /= np.sqrt((1+(low/(f+1))**4) * (1+(f/high)**6))
    signal = np.fft.irfft(spectrum, n=len(t))
    return signal / np.std(signal)


def brush(bus, start, duration, level, low, high, pan=0, grain=0):
    t = clock(duration)
    times = np.arange(0, duration + .05, .024)
    flutter = np.interp(t, times, rng.uniform(-.55, .65, len(times)))
    rustle = 1 + grain * (.58*flutter + .12*air(t, 45, 126))
    mix(bus, start, air(t, low, high)*rustle*np.sin(np.pi*t/duration)**1.7, level, pan)


def voice(bus, start, hz, level, decay=.25, pan=0, timbre='harp'):
    modes = {
        'wood': [(1, 1), (1.53, .47), (2.71, .26), (4.19, .09)],
        'harp': [(1, 1), (2.001, .30), (3.01, .12), (4.02, .06)],
        'bell': [(1, 1), (1.003, .47), (2.52, .14), (4.12, .065)],
    }
    t = clock(decay*6)
    attack = .009 if timbre == 'wood' else .025
    wave = sum(amp * np.sin(TAU*hz*ratio*t) * np.exp(-t*ratio**.6/decay)
               for ratio, amp in modes[timbre])
    mix(bus, start, wave*(1-np.exp(-t/attack)), level, pan)


def bubbles(bus, start, duration, amount, level, base):
    for _ in range(amount):
        hz = base * rng.uniform(.5, 3.8)
        t = clock(rng.uniform(.012, .034))
        chirp = np.sin(TAU*hz*(t+rng.uniform(.6, 3)*t*t))
        droplet = (1-np.exp(-t/.0018))*np.exp(-t*4/t[-1])
        mix(bus, start+rng.random()*duration, chirp*droplet,
            level*rng.uniform(.1, 1), rng.uniform(-.65, .65))


def warble(bus, start, hz, level, pan, cricket=False):
    for i in range(4 if cricket else rng.integers(2, 5)):
        duration = .043 if cricket else rng.uniform(.09, .205)
        t = clock(duration)
        u = t/duration
        f = hz*(1+.012*np.sin(260*t)) if cricket else hz*(
            [1, .9, 1.1, .82][i] + rng.uniform(.08, .28)*np.sin(3.7*u-.5) + .031*np.sin(88*t))
        signal = np.sin(TAU*np.cumsum(f)/RATE) * np.sin(np.pi*u)**2
        mix(bus, start+i*(.061 if cricket else .21), signal, level/(1+.17*i), pan)


def write(name, bus, rms_db, loop=False):
    if loop:
        # Equal-power crossfade across the loop seam
        n = RATE * 2
        phase = np.linspace(0, np.pi/2, n)[:, None]
        bus[:n] = bus[-n:]*np.cos(phase) + bus[:n]*np.sin(phase)
        bus = bus[:-n]
    else:
        for delay, gain in [(.037, .12), (.061, .09), (.091, .06), (.156, .05)]:
            n = round(delay*RATE)
            bus[n:] += bus[:-n, ::-1] * gain
        bus[:320] *= np.linspace(0, 1, 320)[:, None]
        bus[-4800:] *= np.linspace(1, 0, 4800)[:, None]
    bus *= min(10**(rms_db/20)/np.sqrt(np.mean(bus**2)), .52/np.max(np.abs(bus)))
    path = OUT / (name+'.mp3')
    aud.Sound.buffer(bus.astype('float32'), RATE).write(
        str(path), RATE, aud.CHANNELS_STEREO, aud.FORMAT_S16, aud.CONTAINER_MP3, aud.CODEC_MP3, 96000, 4096)
    decoded = aud.Sound(str(path)).data()
    assert np.isfinite(decoded).all() and np.max(np.abs(decoded)) < .65
    print(f'{name:18} {len(decoded)/RATE:5.2f}s  RMS {10*np.log10(np.mean(decoded**2)):5.1f} dBFS')


def landscape(name, wind, leaves, water, birds=0, insects=0):
    bus = track(30)
    t = clock(30)
    for side in [-1, 1]:
        sway = .74+.16*np.sin(t*.83+side)+.11*np.sin(t*1.6)+.07*np.cos(t*3.1*side)
        mix(bus, 0, air(t, 90, 460)*sway, wind, side*.52)
        mix(bus, 0, air(t, 540, 4200)*sway**2, leaves, side*.72)
        if water:
            mix(bus, 0, air(t, 230, 2300)*(.7+sway*.35), water, side*.48)
    for start in np.arange(.5, 28, 1.65):
        brush(bus, start, rng.uniform(.65, 2.7), leaves*.92, 750, 3900, rng.uniform(-.8, .8), .72)
    if water:
        bubbles(bus, .1, 29.7, 3850, water*1.65, 700)
    for i in range(birds):
        warble(bus, 2.8+24*i/birds+rng.uniform(-.65, .65), rng.uniform(1370, 2260),
               .72 if water else .43, rng.uniform(-.6, .6))
    for i in range(insects):
        warble(bus, rng.uniform(1, 29), rng.uniform(3110, 4250), .12, rng.uniform(-.8, .8), True)
    write(name, bus, -30 if name != 'river-night' else -32, loop=True)


# 4 seamless ambience loops
landscape('river-day', .20, .10, .44, birds=2, insects=0)
landscape('river-night', .16, .05, .22, birds=0, insects=28)
landscape('river-dawn', .16, .08, .34, birds=6, insects=0)
landscape('river-dusk', .22, .11, .28, birds=2, insects=14)


# Global soft page turn
bus = track(0.95)
brush(bus, 0.04, 0.58, 0.14, 340, 2400, pan=0.12, grain=0.85)
voice(bus, 0.08, 392, 0.16, decay=0.22, pan=-0.1, timbre='harp')
write('page-turn', bus, -30)


def cue(index, bus):
    write(f'scene-{index:02}-cue', bus, -28)


# Scene 01 (2.7s, splash): two soft river-stone water swells + gentle low harp fifth
bus = track(2.7)
for start, pan in [(0.22, -0.32), (1.12, 0.2)]:
    brush(bus, start, 0.68, 0.22, 190, 1700, pan=pan, grain=0.45)
    brush(bus, start + 0.08, 0.58, 0.12, 680, 4600, pan=pan)
    bubbles(bus, start + 0.05, 0.72, 260, 0.22, 720)
voice(bus, 0.24, 220, 0.36, decay=0.42, pan=-0.2, timbre='harp')
voice(bus, 0.85, 330, 0.32, decay=0.45, pan=0.2, timbre='harp')
cue(1, bus)

# Scene 02 (3.3s, sunbeams): warm canopy rustle + luminous ascending harp/bell shimmer
bus = track(3.3)
brush(bus, 0.0, 3.1, 0.055, 580, 4000, grain=0.65)
for i, hz in enumerate([392, 494, 587, 784, 988]):
    timbre = 'harp' if i < 3 else 'bell'
    voice(bus, 0.18 + i * 0.36, hz, 0.28 / (1 + i * 0.14), decay=0.48, pan=-0.42 + i * 0.21, timbre=timbre)
cue(2, bus)

# Scene 03 (3.2s, fireflies): delicate sparkling bell notes + gentle night air brush
bus = track(3.2)
brush(bus, 0.0, 3.0, 0.04, 700, 3400, grain=0.55)
for i, hz in enumerate([587, 880, 659, 988, 784]):
    voice(bus, 0.16 + i * 0.44, hz, 0.22, decay=0.38, pan=-0.5 + i * 0.25, timbre='bell')
cue(3, bus)

# Scene 04 (3.2s, wind): sweeping soft dawn breeze + cheerful songbird warble + warm landing harp bloom
bus = track(3.2)
for i in range(4):
    brush(bus, 0.12 + i * 0.34, 1.55, 0.10, 180 + i * 65, 1100 + i * 280, pan=0.55 - i * 0.36, grain=0.5)
warble(bus, 0.65, 1760, 0.48, pan=-0.18)
voice(bus, 1.65, 523, 0.30, decay=0.42, pan=-0.15, timbre='harp')
voice(bus, 1.88, 659, 0.28, decay=0.46, pan=0.18, timbre='harp')
cue(4, bus)

# Scene 05 (3.0s, leaf-trail): panning soft leaf rustles + three tender shy harp/wood notes
bus = track(3.0)
for i in range(5):
    brush(bus, 0.14 + i * 0.42, 0.72, 0.11, 480, 4600, pan=-0.55 + i * 0.27, grain=1.2)
for i, (hz, timbre) in enumerate([(330, 'harp'), (392, 'wood'), (494, 'harp')]):
    voice(bus, 0.38 + i * 0.62, hz, 0.30, decay=0.36, pan=-0.2 + i * 0.2, timbre=timbre)
cue(5, bus)

# Scene 06 (3.0s, kindness): comforting warm harp chord + subtle river-droplet sparkle
bus = track(3.0)
for i, hz in enumerate([262, 330, 392, 523, 659]):
    voice(bus, 0.12 + i * 0.22, hz, 0.32 / (1 + i * 0.1), decay=0.48, pan=-0.3 + i * 0.15, timbre='harp')
bubbles(bus, 0.9, 1.4, 80, 0.14, 780)
cue(6, bus)

# Scene 07 (3.2s, meadow): morning songbird call + 3 playful high nestling chirps + wood/harp arpeggio
bus = track(3.2)
warble(bus, 0.15, 1860, 0.42, pan=-0.35)
for i, (start, hz, pan) in enumerate([(1.05, 2520, -0.1), (1.36, 2860, 0.15), (1.68, 2680, 0.35)]):
    warble(bus, start, hz, 0.20, pan=pan)
for i, (hz, timbre) in enumerate([(392, 'wood'), (494, 'harp'), (587, 'wood'), (784, 'harp')]):
    voice(bus, 0.28 + i * 0.44, hz, 0.28, decay=0.34, pan=-0.35 + i * 0.23, timbre=timbre)
cue(7, bus)

# Scene 08 (3.5s, golden-leaves): shimmering golden leaf breeze + warm major-9th harp & bell wind-chime cadence
bus = track(3.5)
brush(bus, 0.0, 3.4, 0.06, 560, 4100, grain=1.25)
for i, (hz, timbre) in enumerate([(262, 'harp'), (392, 'harp'), (494, 'bell'), (587, 'bell'), (784, 'bell'), (523, 'harp')]):
    voice(bus, 0.14 + i * 0.36, hz, 0.29 / (1 + i * 0.12), decay=0.56, pan=-0.4 + i * 0.16, timbre=timbre)
cue(8, bus)
