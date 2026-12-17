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

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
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
 * Computes GPU-composited transform offsets for a single diorama layer.
 */
export function computeLayerMotion(input: LayerMotionInput): LayerMotionOutput {
  const { progress, depth, scrubSpeed, pointerX, pointerY, reducedMotion } = input;
  if (reducedMotion) return { tx: 0, ty: 0, scale: 1 };

  const travel = clamp(progress, 0, 1) * scrubSpeed;
  return {
    tx: pointerX * depth * 16,
    ty: pointerY * depth * 10 - travel * depth * 32,
    scale: 1 + travel * 0.035 * depth,
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return document.documentElement.hasAttribute('data-paused') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function hasFinePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches;
}

export function supportsScrollDrivenAnimations(): boolean {
  if (typeof CSS === 'undefined' || typeof CSS.supports !== 'function') return false;
  return CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
}
