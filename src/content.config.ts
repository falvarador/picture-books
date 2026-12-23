import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { emotions, type Emotion } from './features/character-model/emotions';
import { effectIcons, type Effect } from './features/story-reader/effect-icons';

const subject = z.union([z.string(), z.array(z.object({
  character: z.string(),
  attachedTo: z.string().optional(),
  pose: z.string().optional(),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  height: z.number().positive().max(100),
  flip: z.boolean().optional(),
  depth: z.number().min(0).max(1).optional(),
  drift: z.tuple([z.number().min(-30).max(30), z.number().min(-30).max(30)]).optional(),
  action: z.enum(['hop', 'push', 'gust', 'stride', 'swim', 'nod', 'lean', 'climb', 'soar']).optional(),
})).min(1)]);

const sceneSchema = z.object({
  id: z.string(),
  emotion: z.enum(Object.keys(emotions) as [Emotion,...Emotion[]]).optional(),
  interaction: z.object({
    effect: z.enum(Object.keys(effectIcons) as [Effect, ...Effect[]]),
    label: z.string().min(1),
  }).optional(),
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
  ambience: z.string().optional(),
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
      previewPath: z.string().regex(/^\/[a-z0-9-]+\/$/).optional(),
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
