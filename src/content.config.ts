import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const subject = z.union([z.string(), z.array(z.object({
  character: z.string(),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  height: z.number().positive().max(100),
  flip: z.boolean().optional(),
  action: z.enum(['hop', 'push', 'gust']).optional(),
})).min(1)]);

const sceneSchema = z.object({
  id: z.string(),
  label: z.string(),
  timeOfDay: z.enum(['dawn', 'day', 'dusk', 'night']),
  scrubSpeed: z.number().min(0.5).max(2).default(1),
  lightDirection: z.enum(['left', 'right', 'top', 'center']).default('right'),
  copyAlign: z.enum(['left', 'right', 'center']).default('left'),
  transition: z
    .enum(['parting-foliage', 'trunk-wipe', 'golden-reveal', 'sky-pan'])
    .default('sky-pan'),
  portraitFocus: z.number().min(0).max(100).optional(),
  placeholderMotif: z.string(),
  highlightSfx: z.string().optional(),
  highlightLabel: z.string().optional(),
  layers: z.object({
    far: z.string(),
    mid: z.string(),
    subject,
    foreground: z.string(),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    slug: z.string(),
    summary: z.string(),
    ageRange: z.string(),
    readingTime: z.string(),
    cover: z.string(),
    accentColor: z.string(),
    pageTurnSfx: z.string().optional(),
    characters: z.record(z.string(), z.object({
      name: z.string(),
      image: z.string(),
      bio: z.string(),
      flying: z.boolean().optional(),
    })).optional(),
    coverLayers: z
      .object({
        layer0: z.string(),
        layer1: z.string(),
        layer2: subject,
        layer3: z.string(),
      })
      .optional(),
    scenes: z.array(sceneSchema).min(1),
  }),
});

export const collections = { stories };
