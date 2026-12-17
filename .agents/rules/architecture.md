---
trigger: always_on
---

# Antigravity Workspace Architecture Rules — Interactive 2.5D Diorama Storybook Collection

## Core Domain & Stack
- **Goal:** Static multi-story interactive 2.5D diorama children's storybook collection built with **Astro 7 (`output: 'static'`)**.
- **Strict Zero-Dependency Rule:** Do not add Tailwind, React, Vue, Alpine, Bootstrap, GSAP, or any external CSS/JS libraries. Use modern native Vanilla CSS and native ES Module Web APIs only.
- **English-Only Code:** Every file path, route (`/stories/[slug]`), CSS variable, class, custom element tag (`<story-book>`, `<story-scene>`, `<story-audio>`, `<story-nav>`, `<story-card>`), TS/JS symbol, frontmatter key, and comment must be in English. Preserve story narration verbatim inside `src/content/stories/*.md`.
- **Light DOM Only:** Never use `attachShadow()` inside Web Components. Custom elements live in Light DOM and are co-located inside their `.astro` files.

## Vertical Slice Architecture (VSA)
- `src/features/catalog/` — Catalog shelf (`/`) and story cards.
- `src/features/story-reader/` — Diorama reader, sticky 4-layer scenes, `timeOfDay` transitions, Light DOM Web Components, SVG placeholders, and Web Audio cue player.
- `src/features/parallax-engine/` — Pure TypeScript scroll/pointer/reduced-motion calculations (`parallax-math.ts`).
- `src/content.config.ts` — Astro 7 Content Collections config (`glob()` from `astro/loaders`, `z` from `astro/zod`; never `src/content/config.ts`).
- `src/content/stories/` — Markdown story files with typed frontmatter and `## scene-XX` sections.
- `src/shared/` — `@layer` CSS (`reset`, `tokens`, `base`, `layout`, `components`, `utilities`), `BaseLayout.astro`, and Markdown scene parser.

## Motion, Color & Audio Contracts
- **GPU & Accessibility:** Animate only `transform` (`translate3d`, `scale`) and `opacity`. Never animate `filter: blur()` or `box-shadow` on scroll. Honor `prefers-reduced-motion: reduce`, support keyboard arrows, and preserve the WCAG 2.2.2 ambient particle pause toggle.
- **`timeOfDay`:** Scenes declare `'dawn' | 'day' | 'dusk' | 'night'`. Switching `data-time-of-day` smoothly transitions registered `@property` `oklch()` custom properties.
- **Voice-First Lyria 4 Audio:** `<story-audio>` starts muted, enforces low gain (`0.18` default, `0.28` ceiling) with gentle fades, and silently skips missing `.mp3` files.
- **View Transitions:** Native `@view-transition { navigation: auto; }` gated by `prefers-reduced-motion: no-preference`, pairing `story-cover-<slug>` and `story-title-<slug>`.
