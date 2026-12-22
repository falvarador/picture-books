## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

---

## Project Architecture & Strict Standards

### 1. Purpose & Domain
Interactive multi-story **2.5D Diorama Children's Storybook Collection** built with **Astro 7 Static SSG (`output: 'static'`)**. Readers scroll through `100dvh` pinned illustrated scenes with 4 depth layers (`data-depth`: `0.15`, `0.45`, `0.80`, `1.25`), pointer micro-parallax, dynamic `timeOfDay` color grading, and subtle voice-first **Lyria 4** sound cues.

### 2. Tech Stack & Strict Prohibitions
- **Three.js is allowed for 3D scenes:** Use `three`, its official addons and the development-only `@types/three` declarations. Load the renderer only on pages that need it. Keep a usable static illustration when WebGL is unavailable. Other external CSS and JS frameworks and libraries, including Tailwind, Bootstrap, React, Vue, Alpine, GSAP and separate animation/audio packages, remain prohibited.
- **English-only codebase:** All file names, routes (`/stories/[slug]`), CSS custom properties, classes, custom element tag names (`<story-book>`, `<story-scene>`, `<story-audio>`, `<story-nav>`, `<story-card>`), TypeScript/JS identifiers, YAML frontmatter keys, and comments must be strictly in English.
- **Story narration language:** Preserve story narration verbatim in `src/content/stories/<slug>.md` (e.g., Spanish in `pie-pequeno.md`).
- **Light DOM Web Components only:** Never attach Shadow DOM (`attachShadow`). Components must render in Light DOM so `@layer` CSS and parallax utilities target `.layer` directly.

### 3. Vertical Slice Architecture (VSA)
- `src/features/catalog/` — Storybook shelf (`/`) and interactive preview cards (`StoryShelf.astro`, `StoryCard.astro`).
- `src/features/story-reader/` — Full diorama reader (`StoryBook.astro`, `StoryScene.astro`, `StoryNav.astro`, `StoryAudio.astro`, `ScenePlaceholderArt.astro`).
- `src/features/parallax-engine/` — Pure TypeScript scroll/pointer/reduced-motion math (`parallax-math.ts`).
- `src/features/forest-3d/` — Three.js character, forest, camera and interaction prototype at `/forest-3d/`. The four-layer contract applies to the 2.5D reader. The prototype uses 3D geometry and camera motion.
- `src/content/stories/` — Story Markdown files with typed frontmatter and `## scene-XX` sections.
- `src/content.config.ts` — Astro 7 Content Collections schema (`defineCollection` + `glob` from `astro/loaders` + `z` from `astro/zod`; do **not** use legacy `src/content/config.ts`).
- `src/shared/` — Global `@layer` tokens/reset/view-transitions (`src/shared/styles/*`), `BaseLayout.astro`, and `markdown-scenes.ts`.
- `src/pages/` — Static routes `index.astro` and `stories/[slug].astro`.

### 4. Co-Location, Modern CSS & Browser APIs
- Co-locate semantic HTML, `<style>`, and `<script>` inside each `.astro` file.
- CSS layers order: `@layer reset, tokens, base, layout, components, utilities;`. Use CSS Nesting, `@container`, `oklch()`, `light-dark()`, `clamp()`, `100dvh`, `@property` color registration, and `@supports ((animation-timeline: view()) and (animation-range: entry))` progressive enhancement.
- Cross-document View Transitions: `@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }` with matching `view-transition-name: story-cover-<slug>` and `story-title-<slug>`.
- DOM animations use `transform` (`translate3d`, `scale`) and `opacity` only. Never animate `filter: blur()` or `box-shadow` during scroll. Three.js may animate geometry, materials, lighting and cameras in WebGL. Always honor `prefers-reduced-motion: reduce`.

### 5. `timeOfDay` Theme Contract & Voice-First Lyria 4 Audio
- Every scene specifies `timeOfDay: 'dawn' | 'day' | 'dusk' | 'night'`. Setting `data-time-of-day` transitions sky gradients, ambient tint, vignette, narration card surface, text contrast, and particle glow.
- `<story-audio>` uses the native **Web Audio API**, starts **muted**, caps gain (`0.18` default, `0.28` max) with fade envelopes so cues never overpower a live narrator's voice, and falls back to silence if `.mp3` files are absent.

### 6. Checklist to Add a New Story
1. Create `src/content/stories/<slug>.md` conforming to `src/content.config.ts` (`title`, `slug`, `summary`, `ageRange`, `readingTime`, `cover`, `accentColor`, `pageTurnSfx`, `scenes[]`) and write each scene's text under `## scene-01`, `## scene-02`, etc.
2. Add 4-layer `.webp` images under `public/assets/<slug>/scene-XX/layer-0.webp` ... `layer-3.webp` (and optional `cover.webp` / `cover/layer-0..3.webp`). Placeholders remain active per layer until `.webp` files exist.
3. Add optional Lyria 4 audio cues under `public/assets/<slug>/audio/page-turn.mp3` and `scene-XX-cue.mp3`.
4. Run `npm run build` to verify static generation of `/stories/<slug>/index.html`.
