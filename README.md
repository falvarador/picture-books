# Interactive Diorama Storybooks

A multi-story collection of interactive web-based children's storybooks designed as **2.5D Diorama Books**. Instead of static eBooks or heavy video sequences, scrolling turns the pages while independent illustrated layers shift with depth, atmosphere changes dynamically with the time of day, and subtle sound effects complement live read-aloud storytelling.

**First Volume:** *Pie Pequeño y el Gran Árbol Dorado* (*Littlefoot and the Great Golden Tree*)

---

## Key Features

- **2.5D Layered Diorama Engine:** Each `100dvh` scene uses 4 depth planes (`data-depth`: `0.15`, `0.45`, `0.80`, `1.25`) with calibrated sticky scroll choreography and smooth pointer/mouse micro-parallax.
- **Dynamic Time-of-Day Atmosphere:** Scenes transition smoothly between `dawn`, `day`, `dusk`, and `night` using reactive `oklch()` CSS custom properties for sky gradients, ambient light, card surfaces, and particle glow.
- **Sound for reading aloud** starts muted. Tap the speaker to enable ambience and volume controls. Tapping the art or action button plays a short effect and gently lowers the background. The reader fetches audio only after opt-in.
- **Multi-Story Markdown Collection:** Stories live as typed Markdown entries in Astro Content Collections, making it easy to add new volumes without touching reader code.
- **Native View Transitions API:** Seamless transitions from the storybook shelf (`/`) to each story reader (`/stories/[slug]`), with graceful degradation and `prefers-reduced-motion` support.
- **3D preview:** Open `/forest-3d/` from the character gallery to walk, turn, zoom in and trigger a greeting or butterfly visit. Choose Emociones to see the 12 story reactions. Each illustrated scene links to the matching reaction. The library and reader stay independent of Three.js.
- **Character review:** Open `/character/` to compare the [Blender study](art/longneck/README.md) with its illustrated sheet. The viewer supports four angles, face detail, free rotation and four animation loops.
- **Golden tree comparison** — Open `/stories/pie-pequeno/#scene-10` and tap the canopy or the leaf button. The 3D link opens the corresponding expression in `/forest-3d/#scene-10`. Each actor can specify an optional `pose` image in Markdown. The `golden-leaves` middle layer pairs the [wonder poses](art/golden-tree/README.md) with falling leaves and character animation.
- **Independent character motion** — The [story poses](art/story-poses/README.md) use the same four depth planes as the cover. In each `subject` entry, `x` and `y` anchor the feet in the cast frame, and `height` sets the sprite height. All three use percentages. Set `depth` from 0 (far) to 1 (near) to control pointer direction, response time and zoom. Set `drift: [x, y]` for the scroll displacement in percentage points of the frame, positive right and down. The optional `action` animates the pose inside that moving frame. Run `node --test tools/check-parallax.mjs` to check the camera math.

---

## Tech Stack & Architecture

Scenes with a cast can opt into an interactive moment in Markdown. For example, `interaction: { effect: splash, label: "Salpicar con Pato" }` adds a button and enables taps on the illustration. The [icon map](src/features/story-reader/effect-icons.ts) defines the supported names. [Scene effects](src/features/story-reader/scene-effects.ts) use the Web Animations API, while the golden tree uses its existing CSS leaf shower. All effects respect pause and reduced motion. See the [twelve scenes in action](art/story-poses/effects.jpg).

The preview in `src/features/forest-3d/` loads the animated Blender export through `src/features/character-model/loader.ts` and projects the original forest painting onto a curved stage. Three.js handles the animated mesh, camera, lighting and foreground plants. Blender is only needed to regenerate the model. The preview falls back to an illustration without WebGL 2. A character's optional `previewPath` links to its preview page.

- **Framework:** [Astro](https://astro.build/) (`output: 'static'` SSG)
- **Architecture:** **Vertical Slice Architecture (VSA)** with co-located HTML, `<style>`, and `<script>` inside `.astro` files
- **Components:** **Light DOM Web Components** (`<story-book>`, `<story-scene>`, `<story-audio>`, `<story-nav>`)
- **CSS:** Vanilla CSS with `@layer`, CSS Nesting, `@container`, `oklch()`, `light-dark()`, `clamp()`, `dvh`, and `animation-timeline: view()` (progressive enhancement)
- **JavaScript:** Native ES Modules (`IntersectionObserver`, `requestAnimationFrame`, Pointer Events, Web Audio API, View Transitions API)
- **Language Policy:** All code, identifiers, file paths, and technical comments are in English. Story narration content is preserved in its original language inside Markdown.

### Directory Structure

```text
├── .github/
│   └── copilot-instructions.md      # GitHub Copilot context & rules
├── AGENTS.md                        # OpenAI Codex / agentic context
├── agent.md                         # Antigravity architecture specification
├── docs/
│   ├── prompts-nano-banana-layers.md # Scene-by-scene 4-layer image prompts
│   └── prompts-lyria-4-audio.md     # Subtle page-turn & cue audio prompts
├── public/
│   └── assets/
│       └── pie-pequeno/
│           ├── audio/               # Environment loops and interaction cues
│           └── scene-01/            # layer-0.webp ... layer-3.webp
└── src/
    ├── content/
    │   ├── config.ts                # Typed Content Collection schema
    │   └── stories/
    │       └── pie-pequeno.md       # Story metadata & narration scenes
    ├── features/
    │   ├── catalog/                 # Storybook shelf (/) slice
    │   ├── parallax-engine/         # Scroll choreography & pointer tilt
    │   └── story-reader/            # Diorama reader, theming & audio
    ├── pages/
    │   ├── index.astro              # Catalog route
    │   └── stories/[slug].astro     # Dynamic static story route
    └── shared/                      # Global @layer tokens & base layout

```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build static SSG output
npm run build

# Preview the production build locally
npm run preview

```

---

## Adding a New Story

1. **Create the Markdown file** in `src/content/stories/<slug>.md` following the schema in `src/content/config.ts`:
* Define `title`, `slug`, `summary`, `ageRange`, `readingTime`, `cover`, `accentColor`, `pageTurnSfx`, and `scenes[]`.
* Set `timeOfDay` (`dawn` | `day` | `dusk` | `night`) and `highlightSfx` for each scene.


2. **Add the illustrated layers** under `public/assets/<slug>/scene-XX/`:
* `layer-0.webp` — Distant background (opaque, ~15% oversized)
* `layer-1.webp` — Mid-ground environment (transparent WebP)
* `layer-2.webp` — Characters and action (transparent WebP)
* `layer-3.webp` — Foreground framing & particles (transparent WebP)


3. **Add optional MP3 tracks** under `public/assets/<slug>/audio/` and reference their public paths in the story frontmatter.
* Set `ambience` per scene. Use the same path for consecutive scenes in one location to keep the loop playing continuously.
* Set `highlightSfx` per scene to synchronize a cue with the interaction. Use `pageTurnSfx` at story level for an optional page turn.
* Missing tracks are skipped. After a mobile interruption, tap the speaker or the illustration to resume sound if it was enabled.


4. Run `npm run build` — the new story appears automatically on the catalog shelf (`/`).

---

## Asset Pipeline Helpers

* **Visual Layers:** Prompts for Google AI Studio / Nano Banana are documented in `docs/prompts-nano-banana-layers.md`. Layers 1–3 are generated on pure solid white (`#FFFFFF`) for clean background removal and WebP conversion.
* **Audio** for Pie Pequeño includes eight ambient loops and twelve interaction cues. The MP3s are checked in. To regenerate them locally, run `blender -b --factory-startup --python-exit-code 1 --python tools/audio/render.py`. See `docs/prompts-lyria-4-audio.md` for alternative prompts.

---

## AI Context Files

This repository includes persistent architecture guidelines to keep AI-assisted development consistent across tools:

* `.github/copilot-instructions.md` — GitHub Copilot
* `AGENTS.md` — OpenAI Codex & compatible agents
* `agent.md` — Antigravity rules & specification

---

## Accessibility & Performance

* Respects `prefers-reduced-motion: reduce` by degrading parallax/view transitions to clean page changes.
* Animates only GPU-composited properties (`transform`, `opacity`).
* Supports keyboard navigation (`←` / `→`) and touch-friendly controls for tablet and mobile read-aloud sessions.
