"""Render the original story soundtrack with Blender's bundled NumPy and Audaspace.
Run from the project root: blender -b --factory-startup --python-exit-code 1 --python tools/audio/render.py
"""
from pathlib import Path
import aud
import numpy as np

OUT = Path(__file__).resolve().parents[2] / 'public/assets/pie-pequeno/audio'
RATE = 32000
TAU = 2 * np.pi
rng = np.random.default_rng(724)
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
    # Soft, wide bands rather than resonant peaks in the speech range.
    f = np.fft.rfftfreq(len(t), 1/RATE)
    spectrum = np.fft.rfft(rng.normal(size=len(t)))
    spectrum /= np.sqrt((1+(low/(f+1))**4) * (1+(f/high)**6))
    signal = np.fft.irfft(spectrum, n=len(t))
    return signal / np.std(signal)


def brush(bus, start, duration, level, low, high, pan=0, grain=0):
    t = clock(duration)
    times = np.arange(0, duration + .05, .024)
    flutter = np.interp(t, times, rng.uniform(-.55,.65,len(times)))
    rustle = 1 + grain * (.58*flutter + .12*air(t,45,126))
    mix(bus, start, air(t, low, high)*rustle*np.sin(np.pi*t/duration)**1.7, level, pan)


def voice(bus, start, hz, level, decay=.25, pan=0, timbre='harp'):
    # A felt attack and independently damped partials for wood, string and glass.
    modes = {
        'wood': [(1,1), (1.53,.47), (2.71,.26), (4.19,.09)],
        'harp': [(1,1), (2.001,.30), (3.01,.12), (4.02,.06)],
        'bell': [(1,1), (1.003,.47), (2.52,.14), (4.12,.065)],
    }
    t = clock(decay*6)
    attack = .009 if timbre == 'wood' else .025
    wave = sum(amp * np.sin(TAU*hz*ratio*t) * np.exp(-t*ratio**.6/decay)
               for ratio, amp in modes[timbre])
    mix(bus, start, wave*(1-np.exp(-t/attack)), level, pan)


def bubbles(bus, start, duration, amount, level, base):
    for _ in range(amount):
        hz = base * rng.uniform(.5, 3.8)
        t = clock(rng.uniform(.012,.034))
        chirp = np.sin(TAU*hz*(t+rng.uniform(.6,3)*t*t))
        droplet = (1-np.exp(-t/.0018))*np.exp(-t*4/t[-1])
        mix(bus, start+rng.random()*duration, chirp*droplet,
            level*rng.uniform(.1,1), rng.uniform(-.65,.65))


def warble(bus, start, hz, level, pan, cricket=False):
    for i in range(4 if cricket else rng.integers(2,5)):
        duration = .043 if cricket else rng.uniform(.09,.205)
        t = clock(duration)
        u = t/duration
        f = hz*(1+.012*np.sin(260*t)) if cricket else hz*(
            [1,.9,1.1,.82][i] + rng.uniform(.08,.28)*np.sin(3.7*u-.5) + .031*np.sin(88*t))
        signal = np.sin(TAU*np.cumsum(f)/RATE) * np.sin(np.pi*u)**2
        mix(bus, start+i*(.061 if cricket else .21), signal, level/(1+.17*i), pan)


def write(name, bus, rms_db, loop=False):
    if loop:
        # Equal-power overlap across the seam. No recurring dip in the wind or water.
        n = RATE * 2
        phase = np.linspace(0, np.pi/2, n)[:,None]
        bus[:n] = bus[-n:]*np.cos(phase) + bus[:n]*np.sin(phase)
        bus = bus[:-n]
    else:
        # Short, diffuse stereo reflections with no distinct repeat.
        for delay, gain in [(.037,.12),(.061,.09),(.091,.06),(.156,.05)]:
            n = round(delay*RATE)
            bus[n:] += bus[:-n,::-1] * gain
        bus[:320] *= np.linspace(0,1,320)[:,None]
        bus[-4800:] *= np.linspace(1,0,4800)[:,None]
    bus *= min(10**(rms_db/20)/np.sqrt(np.mean(bus**2)), .52/np.max(np.abs(bus)))
    path = OUT / (name+'.mp3')
    aud.Sound.buffer(bus.astype('float32'),RATE).write(
        str(path), RATE, aud.CHANNELS_STEREO, aud.FORMAT_S16, aud.CONTAINER_MP3, aud.CODEC_MP3, 96000, 4096)
    decoded = aud.Sound(str(path)).data()
    assert np.isfinite(decoded).all() and np.max(np.abs(decoded)) < .65
    print(f'{name:18} {len(decoded)/RATE:5.2f}s  RMS {10*np.log10(np.mean(decoded**2)):5.1f} dBFS')


def landscape(name, wind, leaves, water, birds=0, insects=0):
    bus = track(30)
    t = clock(30)
    for side in [-1,1]:
        sway = .74+.16*np.sin(t*.83+side)+.11*np.sin(t*1.6)+.07*np.cos(t*3.1*side)
        mix(bus, 0, air(t,90,460)*sway, wind, side*.52)
        mix(bus, 0, air(t,540,4200)*sway**2, leaves, side*.72)
        if water:
            mix(bus, 0, air(t,230,2300)*(.7+sway*.35), water, side*.48)
    for start in np.arange(.5,28,1.65):
        brush(bus, start, rng.uniform(.65,2.7), leaves*.92, 750, 3900, rng.uniform(-.8,.8), .72)
    if water:
        bubbles(bus,.1,29.7,3850,water*1.65,700)
    for i in range(birds):
        warble(bus, 2.8+24*i/birds+rng.uniform(-.65,.65), rng.uniform(1370,2260),
               .78 if water else .43, rng.uniform(-.6,.6))
    for i in range(insects):
        warble(bus, rng.uniform(1,29), rng.uniform(3110,4250), .12, rng.uniform(-.8,.8), True)
    write(name, bus, -30 if name != 'night' else -32, loop=True)


landscape('meadow', .20,.09,.32,5)
landscape('grove', .28,.11,.09,3)
landscape('canopy', .24,.17,0,5)
landscape('brook', .14,.055,.48,1)
landscape('trail', .28,.20,0,2)
landscape('hill', .48,.07,0,0,9)
landscape('clearing', .24,.11,0,0,19)
landscape('night', .16,.046,.066,0,36)


def cue(index, bus):
    write(f'scene-{index:02}-cue', bus, -28)


# The attack times below follow the action beats in scene-effects.ts.
bus = track(1.85)
for i, hz in enumerate([293,370,440,587]):
    start = .09+.225*i
    voice(bus,start,hz,.62,.16,(-.5,.02,.24,.54)[i],'wood')
    brush(bus,start+.24,.27,.055,230,1160,grain=.7)
cue(1,bus)

bus = track(2.95)
for start,hz in [(.06,262),(.63,392),(1.2,523),(1.77,659)]:
    voice(bus,start,hz,.4,.38,np.sin(start*4)*.24)
cue(2,bus)

bus = track(3.45)
brush(bus,0,3.4,.046,650,4500,grain=.7)
for i,hz in enumerate([523,784,988,1175,1568]):
    voice(bus,.22+i*.36,hz,.2/(1+i*.22),.48,i*.22-.44,'bell')
cue(3,bus)

bus = track(2.7)
for start,pan in [(.29,-.35),(1.21,.15)]:
    brush(bus,start-.13,.42,.26,170,1500,pan)
    brush(bus,start,.73,.15,680,5900,pan)
    bubbles(bus,start,.72,350,.28,760)
    bubbles(bus,start+.45,.45,24,.38,400)
cue(4,bus)

bus = track(2.9)
brush(bus,.05,.85,.045,120,760,grain=1)
for i,hz in enumerate([147,185,220,247,294]):
    start = .91+i*.285
    voice(bus,start,hz,.76,.12,.46-.13*i,'wood')
    brush(bus,start-.03,.15,.11,120,1160)
    bubbles(bus,start,.22,14,.1,480)
cue(5,bus)

bus = track(2.4)
brush(bus,0,1.2,.09,130,700,grain=.95)
for start,hz in [(.46,126),(.57,147),(.69,185),(.744,105),(.84,264),(.99,324)]:
    voice(bus,start,hz,.52,.14,.23,'wood')
brush(bus,.69,1.42,.064,560,4370,grain=1.45)
cue(6,bus)

bus = track(3.45)
for i in range(7):
    start = .22 + .265*i
    brush(bus,start,.76,.12,490,5500,.6-i*.17,grain=1.55)
    brush(bus,start+.46,.35,.11,120,760,.6-i*.17)
voice(bus,2.58,784,.16,.24,-.32,'bell')
cue(7,bus)

bus = track(3.31)
for i in range(6):
    brush(bus,.23*i,1.96,.11,140+i*77,720+i*200,.77-i*.3)
    brush(bus,.11+.23*i,1.45,.04,710,3900,.77-i*.3,grain=.6)
cue(8,bus)

bus = track(3.05)
for i,hz in enumerate([196,247,294,392,494]):
    voice(bus,.12+i*.33,hz,.48,.25,i*.25-.5)
    voice(bus,.135+i*.33,2*hz,.16,.13,i*.25-.5,'wood')
cue(9,bus)

bus = track(3.5)
brush(bus,0,3.48,.061,590,4070,grain=1.4)
for i,hz in enumerate([392,587,784,988,1175,784,1319,1175]):
    voice(bus,.06+.12*i+.022*i*i,hz,.27/(1+i*.22),.53,.53*np.sin(i*5),'bell')
cue(10,bus)

bus = track(3.42)
for i,hz in enumerate([659,988,784,1175,988,1318]):
    voice(bus,[.1,.48,1,1.58,1.93,2.42][i],hz,.25,.24,.64*np.cos(i*5),'bell')
    brush(bus,.1+i*.41,.55,.012,1000,3500,grain=1)
cue(11,bus)

bus = track(3.5)
for i,hz in enumerate([523,392,330,262]):
    voice(bus,.08+i*.48,hz,.46,.42,.2*np.cos(i*4))
    voice(bus,.12+i*.48,hz*2,.104,.52,-.18,'bell')
voice(bus,1.64,392,.2,.53)
cue(12,bus)
