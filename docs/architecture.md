# Architecture & Developer Guide

## Overview
This repository hosts a multi-story **2.5D Diorama Children's Storybook Collection** built with **Astro 7 Static Site Generation (`output: 'static'`)**, modern native CSS, and Light DOM Web Components.

## Vertical Slice Architecture (VSA)

| Slice | Responsibility | Key Files |
| :--- | :--- | :--- |
| `src/features/catalog/` | Home storybook shelf (`/`) and interactive preview cards | `StoryShelf.astro`, `StoryCard.astro` |
| `src/features/story-reader/` | 2.5D diorama reader, sticky 4-layer scenes, navigation, Lyria 4 audio player, and `timeOfDay`-aware SVG placeholders | `StoryBook.astro`, `StoryScene.astro`, `StoryNav.astro`, `StoryAudio.astro`, `ScenePlaceholderArt.astro` |
| `src/features/parallax-engine/` | Pure TypeScript scroll progress, pointer tilt lerp, and `prefers-reduced-motion` math | `parallax-math.ts` |
| `src/content/stories/` | Markdown story manuscripts with typed frontmatter and `## scene-XX` sections | `pie-pequeno.md` |
| `src/shared/` | Global `@layer` styles, `oklch()`/`light-dark()` tokens, View Transitions, base layout, and Markdown parser | `styles/global.css`, `styles/tokens.css`, `styles/view-transitions.css`, `layouts/BaseLayout.astro`, `utils/markdown-scenes.ts` |
| `src/pages/` | Static SSG route entrypoints | `index.astro`, `stories/[slug].astro` |

## Technical Standards
1. **Astro 7 Content Collections:** Defined in `src/content.config.ts` using `glob()` from `astro/loaders` and `z` from `astro/zod`.
2. **Co-location & Light DOM Web Components:** Each `.astro` component co-locates its HTML, `<style>`, and `<script>` registering custom elements (`<story-book>`, `<story-scene>`, `<story-audio>`, `<story-nav>`, `<story-card>`) in **Light DOM** (zero Shadow DOM).
3. **Modern Vanilla CSS:** Uses `@layer reset, tokens, base, layout, components, utilities;`, native CSS Nesting, `@container`, `oklch()`, `light-dark()`, `clamp()`, `100dvh`, registered `@property` color tokens, and progressive `@supports ((animation-timeline: view()) and (animation-range: entry))`.
4. **Native View Transitions API:** `@view-transition { navigation: auto; }` morphs `story-cover-<slug>` and `story-title-<slug>` seamlessly from `/` to `/stories/[slug]`.
5. **Dynamic `timeOfDay` Lighting:** Scenes declare `dawn`, `day`, `dusk`, or `night`, updating `data-time-of-day` on `<story-book>` to transition sky, ambient tint, vignette, card surface, text contrast, and particle glow.
6. **Voice-First Lyria 4 Audio:** `<story-audio>` uses the native Web Audio API, starts muted, caps volume at `0.28` (`0.18` default) with fade envelopes so narration aloud stays primary, and falls back silently if `.mp3` files are absent.

---

## Running Locally

```bash
npm install
npm run dev
```

For AI agents in this repository (per `AGENTS.md`), start and manage the dev server in background mode:

```bash
npx astro dev --background
npx astro dev status
npx astro dev logs
npx astro dev stop
```

Build static output into `dist/`:

```bash
npm run build
```

---

## How to Add a New Story

1. **Create the Markdown manuscript:** Add `src/content/stories/<slug>.md` with frontmatter matching `src/content.config.ts` (`title`, `slug`, `summary`, `ageRange`, `readingTime`, `cover`, `accentColor`, `pageTurnSfx`, and `scenes[]`) and body sections `## scene-01`, `## scene-02`, etc.
2. **Generate or drop in 4-layer `.webp` plates:**
   - Place cover assets at `public/assets/<slug>/cover.webp` and `public/assets/<slug>/cover/layer-0.webp` ... `layer-3.webp`.
   - Place per-scene plates at `public/assets/<slug>/scene-XX/layer-0.webp` (opaque background), `layer-1.webp` (transparent midground), `layer-2.webp` (transparent characters), and `layer-3.webp` (transparent foreground framing).
   - Missing artwork uses the corresponding `ScenePlaceholderArt.astro` layer. The static build checks local assets before rendering. Rebuild after adding art or sound files.
   - `Diorama.astro` also supports reusable assets for the cover and the reader. Use `particles` in `layer1` or `mid` to animate fireflies. Set `layer2` or `subject` to a list of characters in back-to-front order. See [illustration sources](story-art.md) and [the complete example](../src/content/stories/pie-pequeno.md).
3. **Add optional Lyria 4 audio cues:**
   - Place `public/assets/<slug>/audio/page-turn.mp3` and `public/assets/<slug>/audio/scene-XX-cue.mp3`.
4. **Verify static build:** Run `npm run build` and check `dist/stories/<slug>/index.html`.

## Positioning characters

Define each character once in the story frontmatter. Use the character key in the scene or cover. The coordinates are percentages of the cast area. The bottom center of the character sits at `x`, `y`, measured from the top left. Set `height` as a percentage of that area. The reader positions the group opposite the narration on wide screens and below it in portrait mode.

```yaml
characters:
  duckbill:
    name: Pato
    image: /assets/pie-pequeno/cast/duckbill.webp
    bio: Le encanta nadar y es la primera en probar el agua.
```

Example excerpt from a scene in `scenes`:

```yaml
layers:
  far: /assets/pie-pequeno/scene-01/layer-0.webp
  mid: particles
  subject:
    - { character: duckbill, x: 18, y: 91, height: 32, flip: true, action: hop }
  foreground: /assets/pie-pequeno/cover/layer-3.webp
```

Use `flying: true` on a character to remove its ground shadow and enable gliding. A placement can override the default motion with `action: hop`, `push` or `gust`. To bring a distant landmark below the narration on narrow phones, set `portraitFocus` on the scene to the horizontal focal point from 0 to 100.
