export interface LayerMotionInput {
  progress: number;
  depth: number;
  scrubSpeed: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}

export interface LayerMotionOutput {
  tx: number;
  ty: number;
  scale: number;
}

export interface ActorDepthOffset {
  tx: number;
  ty: number;
}

export interface SceneTransitionState {
  active: boolean;
  clipPath: string;
  trunkPct: number;
  leftFoliagePct: number;
  rightFoliagePct: number;
}

export type TransitionKind =
  | 'parting-foliage'
  | 'trunk-wipe'
  | 'golden-reveal'
  | 'sky-pan';

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function smoothstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

/**
 * Computes normalized 0..1 progress while a sticky scene container travels through the viewport.
 */
export function computeTrackProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const travel = rectHeight - viewportHeight;
  if (travel <= 0) {
    return clamp(1 - rectTop / Math.max(viewportHeight, 1), 0, 1);
  }
  return clamp(-rectTop / travel, 0, 1);
}

/**
 * Computes normalized 0..1 entrance progress as a scene enters from below the fold.
 */
export function computeEntryProgress(
  rectTop: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0) return 1;
  return clamp(1 - rectTop / (viewportHeight * 0.92), 0, 1);
}

/**
 * Computes GPU-composited transform offsets for a single diorama layer.
 */
export function computeLayerMotion(input: LayerMotionInput): LayerMotionOutput {
  const { progress, depth, scrubSpeed, pointerX, pointerY, reducedMotion } = input;
  const baseScale = depth <= 0.2 ? 1.07 : depth >= 1.1 ? 1.05 : 1;

  if (reducedMotion) {
    return { tx: 0, ty: 0, scale: baseScale };
  }

  const travel = clamp(progress, 0, 1) * scrubSpeed;
  const isForeground = depth >= 1.1;

  // Foreground frame moves in subtle opposition on pointer X/Y to heighten shadow-box depth
  const pointerFactorX = isForeground ? -depth * 18 : depth * 16;
  const pointerFactorY = isForeground ? -depth * 8 : depth * 10;

  const rawTy = pointerY * pointerFactorY - travel * depth * 34;
  // Asymmetric bottom clamp on foreground ferns so cut edges never lift above the bottom frame
  const ty = isForeground ? Math.max(0, rawTy + 10) : rawTy;

  return {
    tx: pointerX * pointerFactorX,
    ty,
    scale: baseScale + travel * 0.042 * depth,
  };
}

/**
 * Computes differential 2.5D depth offsets per character sprite based on vertical ground placement.
 */
export function computeActorDepthOffset(
  footYPercent: number,
  flying: boolean,
  progress: number,
  pointerX: number,
  pointerY: number,
  reducedMotion: boolean
): ActorDepthOffset {
  if (reducedMotion) return { tx: 0, ty: 0 };

  const depthFactor = flying ? 1.25 : clamp((footYPercent - 62) / 36, 0.15, 1.15);
  const travel = clamp(progress, 0, 1);
  return {
    tx: pointerX * depthFactor * 9,
    ty: pointerY * depthFactor * 5 - travel * depthFactor * 10,
  };
}

/**
 * Computes one-way physical wipe progress (`clip-path` + prop translation) on scene entrance.
 */
export function computeSceneTransition(
  entryProgress: number,
  transition: TransitionKind,
  reducedMotion: boolean
): SceneTransitionState {
  if (reducedMotion || transition === 'sky-pan' || entryProgress >= 0.995) {
    return {
      active: false,
      clipPath: 'none',
      trunkPct: -130,
      leftFoliagePct: -115,
      rightFoliagePct: 115,
    };
  }

  const t = smoothstep(entryProgress);

  if (transition === 'trunk-wipe') {
    const revealLeft = clamp((1 - t) * 100, 0, 100);
    // Keep trunk centered right across the revealLeft% boundary (50% = center of frame)
    const trunkPct = 50 - t * 108;
    return {
      active: true,
      clipPath: `inset(0 0 0 ${revealLeft.toFixed(2)}%)`,
      trunkPct,
      leftFoliagePct: -115,
      rightFoliagePct: 115,
    };
  }

  // 'parting-foliage' and 'golden-reveal' open symmetrically from the center seam
  const openInset = clamp((1 - t) * 46, 0, 46);
  const spread = t * 88;
  return {
    active: true,
    clipPath: `inset(0 ${openInset.toFixed(2)}% 0 ${openInset.toFixed(2)}%)`,
    trunkPct: -130,
    leftFoliagePct: -spread,
    rightFoliagePct: spread,
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    document.documentElement.hasAttribute('data-paused') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function hasFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches;
}

export function supportsScrollDrivenAnimations(): boolean {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return false;
  return CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
}
