# GitHub Copilot Instructions — Interactive 2.5D Diorama Storybook Collection

## 1. Project Purpose
Multi-story interactive web-based children's storybook collection ("2.5D Diorama Book") built with **Astro 7 Static Site Generation (`output: 'static'`)**. Scrolling turns illustrated 4-layer scenes with depth parallax, dynamic `timeOfDay` color shifts, pointer micro-tilt, and subtle voice-first **Lyria 4** audio cues.

## 2. Strict Prohibitions & Language Rules
- **English-only code:** All file names, directory paths, routes (`/stories/[slug]`), CSS custom properties, class names, Web Component tag names (`<story-book>`, `<story-scene>`, `<story-audio>`, `<story-nav>`, `<story-card>`), TypeScript/JS identifiers, frontmatter keys, and comments must be in English.
- **Story narration:** Story Markdown content under `src/content/stories/*.md` preserves exact narration prose (e.g., Spanish for *Pie Pequeño y el Gran Árbol Dorado*).
- **Zero external CSS/JS libraries:** Never install or import Tailwind, Bootstrap, React, Vue, Alpine, GSAP, Lenis, or any runtime UI/animation library. Use native browser APIs and Vanilla CSS only.
- **No Shadow DOM:** Custom elements must use **Light DOM** so global `@layer` CSS, component `<style>`, and parallax selectors access `.layer` elements directly.

## 3. Vertical Slice Architecture (VSA)
Organize code by feature slice, never generic horizontal layers:
- `src/features/catalog/` — Home shelf (`/`) and story cards (`StoryShelf.astro`, `StoryCard.astro`).
- `src/features/story-reader/` — Diorama reader (`StoryBook.astro`, `StoryScene.astro`, `StoryNav.astro`, `StoryAudio.astro`, `ScenePlaceholderArt.astro`).
- `src/features/parallax-engine/` — Pure TypeScript parallax, pointer lerp, and `prefers-reduced-motion` helpers (`parallax-math.ts`).
- `src/content/stories/` — Story Markdown entries with typed frontmatter and `## scene-XX` body sections.
- `src/content.config.ts` — Astro 7 Content Collections config using `glob()` from `astro/loaders` and `z` from `astro/zod`.
- `src/shared/` — Global `@layer` CSS tokens (`reset.css`, `tokens.css`, `view-transitions.css`, `global.css`), `BaseLayout.astro`, and `markdown-scenes.ts`.

## 4. Co-Location, Modern CSS & Web Standards
- Keep semantic HTML, `<style>`, and `<script>` (registering Light DOM Web Components) co-located inside each `.astro` file.
- Use native CSS `@layer` (`reset`, `tokens`, `base`, `layout`, `components`, `utilities`), CSS Nesting, `@container`, `oklch()`, `light-dark()`, `clamp()`, `100dvh`, and Scroll-Driven Animations (`@supports ((animation-timeline: view()) and (animation-range: entry))`) as progressive enhancement.
- Use native View Transitions (`@view-transition { navigation: auto; }` gated by `prefers-reduced-motion: no-preference`) with matching `view-transition-name` on covers (`story-cover-<slug>`) and titles (`story-title-<slug>`).
- **GPU-only motion:** Animate only `transform` (`translate3d`, `scale`) and `opacity`. Never animate `filter: blur()` or `box-shadow` on scroll. Honor `prefers-reduced-motion: reduce` and provide a pause toggle for ambient particles.

## 5. Dynamic `timeOfDay` & Voice-First Lyria 4 Audio
- Valid `timeOfDay` values: `'dawn' | 'day' | 'dusk' | 'night'`. Updating `data-time-of-day` transitions registered `@property` `oklch()` variables across sky, vignette, ambient tint, narration card, text contrast, and particle glow.
- `<story-audio>` uses the native **Web Audio API**, defaults to **muted**, caps gain low (`0.18` default, `0.28` max) with gentle fade-in/fade-out envelopes so cues never overpower a live human narrator, and silently ignores missing `.mp3` files.

## 6. Adding a New Story
1. Add `src/content/stories/<slug>.md` matching the schema in `src/content.config.ts`, with `## scene-01` ... `## scene-NN` body headings.
2. Place 4-layer `.webp` plates in `public/assets/<slug>/scene-XX/layer-0.webp` ... `layer-3.webp` (plus optional `cover/layer-0..3.webp` and `cover.webp`). Until added, SVG `timeOfDay`-aware placeholders render automatically.
3. Place optional Lyria 4 audio in `public/assets/<slug>/audio/page-turn.mp3` and `scene-XX-cue.mp3`.
