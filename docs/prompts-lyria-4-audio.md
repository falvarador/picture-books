# Lyria 4 Audio Cue Prompt Guide: *Pie Pequeño y el Gran Árbol Dorado*

The shipped soundtrack is synthesized locally with [the audio renderer](../tools/audio/render.py). The prompts below are optional alternatives. The reader uses `ambience` for continuous loops and `highlightSfx` for taps. It lowers ambience to 40% of its usual level during a cue and restores it over 680 ms.

All audio in this collection follows a strict **Voice-First Mixing Rule**:
- Every sound cue is designed to sit **softly underneath a parent or teacher reading aloud**.
- Keep generated cues **short (`1.2s–3.5s`)**, **gentle (`-24 LUFS` to `-28 LUFS`)**, with **soft attack envelopes**, **no sharp transients**, **no vocals**, **no heavy drums/percussion**, and **no busy counter-melodies** that compete with spoken storytelling.
- Runtime playback in `<story-audio>` uses the native Web Audio API with a low master `GainNode` (`0.18` default, `0.28` ceiling) and smooth fade-in / fade-out envelopes.

---

## Asset Placement

Export generated audio files as lightweight `.mp3` files under `public/assets/pie-pequeno/audio/`:
- `public/assets/pie-pequeno/audio/page-turn.mp3`
- `public/assets/pie-pequeno/audio/scene-01-cue.mp3` ... `public/assets/pie-pequeno/audio/scene-12-cue.mp3`

If any `.mp3` file is missing, `<story-audio>` degrades gracefully to silence without errors.

---

## 1. Global Page-Turn Sound Effect

### `page-turn.mp3` (`~1.0s`)
> **Lyria 4 Prompt:**
> Ultra-soft, intimate acoustic foley of a single thick cotton storybook page turning gently in a quiet room, blended with a whisper-light warm wooden marimba air harmonic. Very low volume, soft attack, zero sharp clicks, warm close-mic room tone, 1.0 second total with smooth natural fade out. Designed to sit quietly beneath a parent's reading voice.

---

## 2. Per-Scene Narrative Highlight Cues

### `scene-01-cue.mp3` — *Mañana en el Valle Verde* (`~2.8s`)
> **Lyria 4 Prompt:**
> Gentle dawn atmosphere for a children's storybook: soft bubbling creek trickle mixed with two distant morning songbird chirps and a single warm felt-harp arpeggio shimmer in C major. Very quiet, airy, soft fade-in and fade-out, no percussion, designed to support spoken narration without distracting.

### `scene-02-cue.mp3` — *El consejo de Sabio* (`~2.5s`)
> **Lyria 4 Prompt:**
> Warm, mysterious yet reassuring acoustic storytelling cue: one soft muted wooden marimba chord followed by a delicate breathy bamboo flute harmonic and subtle leaf rustle. Very soft, calm, unhurried, smooth fade-out, sitting far below a speaking voice.

### `scene-03-cue.mp3` — *Rumbo al bosque frondoso* (`~2.8s`)
> **Lyria 4 Prompt:**
> Lighthearted sunlit forest cue: gentle warm breeze drifting through canopy leaves with three soft pluck notes on a nylon-string acoustic guitar suggesting cheerful footsteps into the woods. Quiet, airy, zero percussion, smooth fade-in and fade-out.

### `scene-04-cue.mp3` — *El arroyo profundo* (`~2.6s`)
> **Lyria 4 Prompt:**
> Soft natural foley of a brisk forest brook flowing around smooth stones, softened with warm low-pass filtering so there is no harsh splash or hiss, paired with a brief gentle plucked cello harmonic. Quiet, unobtrusive, 2.6 seconds with smooth fade edges.

### `scene-05-cue.mp3` — *El puente de piedras* (`~2.5s`)
> **Lyria 4 Prompt:**
> Subtle tactile foley of three smooth river stones settling gently into place, accented by three rising warm kalimba notes representing teamwork and a safe crossing. Soft volume, rounded wooden tone, no sharp transients, smooth fade-out.

### `scene-06-cue.mp3` — *El sendero bloqueado* (`~2.4s`)
> **Lyria 4 Prompt:**
> Soft muffled wooden creak of thick mossy branches shifting aside on forest earth, followed by a gentle reassuring warm acoustic bass pluck. Very low volume, warm organic texture, non-startling, smooth fade-in and fade-out.

### `scene-07-cue.mp3` — *Camino de hojas grandes* (`~2.6s`)
> **Lyria 4 Prompt:**
> Delicate crisp rustle of wide green leaves being laid softly onto damp forest ground, accompanied by two quiet glass-celesta sparkles. Intimate, whisper-quiet, gentle fade-out so spoken narration stays completely clear.

### `scene-08-cue.mp3` — *La colina y el viento* (`~2.8s`)
> **Lyria 4 Prompt:**
> Soft twilight wind sighing gently across an open hillside, blended with a single tender, slightly wistful muted piano chord that softens into warmth. Filtered smoothly with no harsh wind roar, low volume, calm fade-out.

### `scene-09-cue.mp3` — *La cadena de amistad* (`~2.8s`)
> **Lyria 4 Prompt:**
> Uplifting yet delicate storybook cue: five soft ascending felt-piano and pizzicato string notes climbing gently like steps of teamwork, warm dusk ambience underneath, zero drums, soft volume, graceful decay.

### `scene-10-cue.mp3` — *El Gran Árbol Dorado* (`~3.2s`)
> **Lyria 4 Prompt:**
> Magical yet hush-quiet golden wonder cue: shimmering wind chimes of warm wood and soft bell harmonics floating over a sustained warm harp chord in major ninth voicing, evoking glowing golden leaves swaying in twilight breeze. Ultra-gentle, airy, smooth fade-in and fade-out.

### `scene-11-cue.mp3` — *De regreso con Sabio* (`~2.8s`)
> **Lyria 4 Prompt:**
> Peaceful nighttime valley cue: soft distant crickets chirping lightly under a calm, warm low-register acoustic guitar harmonic and gentle night breeze. Whisper-quiet, cozy bedtime mood, smooth fade edges.

### `scene-12-cue.mp3` — *La verdadera magia* (`~3.2s`)
> **Lyria 4 Prompt:**
> Tender lullaby-like storybook closing accent: three delicate warm music-box and felt-harp notes resolving gently home in a peaceful cadence, backed by soft night air. Ultra-soft, heartwarming, smooth slow fade into silence.
