export const emotions = {
  Joy: 'Alegría',
  Listen: 'Curiosidad',
  Excited: 'Entusiasmo',
  Worry: 'Preocupación',
  Idea: '¡Una idea!',
  Surprise: 'Sorpresa',
  Caution: 'Cautela',
  Hope: 'Del desánimo a la esperanza',
  Resolve: 'Determinación',
  Wonder: 'Asombro',
  Gratitude: 'Gratitud',
  Affection: 'Cariño',
} as const;

export type Emotion = keyof typeof emotions;
