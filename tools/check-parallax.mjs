import assert from 'node:assert/strict';
import { test } from 'node:test';
import { computeActorMotion, followCamera } from '../src/features/parallax-engine/parallax-math.ts';

const origin = { x: 0, y: 0, progress: 0 };
const target = { x: 1, y: -1, progress: 1 };
const far = { depth: .16, dx: 2, dy: -6, flying: false };
const near = { depth: .99, dx: 1, dy: -7, flying: false };
const flyer = { depth: .4, dx: -13, dy: 8, flying: true };
const identity = { tx: 0, ty: 0, scale: 1 };

test('actors at the same foot height can pan in opposite directions', () => {
  const pan = { ...target, progress: 0 };
  const back = computeActorMotion(far, pan, false);
  const front = computeActorMotion(near, pan, false);
  assert.ok(back.tx < 0 && front.tx > 0);
  assert.ok(back.ty > 0 && front.ty < 0);
});

test('scroll reaches the authored endpoints and lifts only the flyer into an arc', () => {
  for (const actor of [near, far, flyer]) {
    const start = computeActorMotion(actor, origin, false);
    assert.equal(Math.hypot(start.tx, start.ty), 0);
    assert.equal(start.scale, 1);
    const half = computeActorMotion(actor, { ...origin, progress: .5 }, false);
    const end = computeActorMotion(actor, { ...origin, progress: 1 }, false);
    assert.equal(end.tx, actor.dx);
    assert.ok(Math.abs(end.ty - actor.dy) < .0001);
    assert.equal(half.ty, actor.dy / 2 - (actor.flying ? 5 : 0));
  }
});

test('camera lag varies by actor and is independent of the display refresh rate', () => {
  const step = actor => followCamera(origin, target, actor, 32);
  assert.ok(step(flyer).x > step(near).x && step(near).x > step(far).x);
  const twice = followCamera(followCamera(origin, target, far, 16), target, far, 16);
  assert.ok(Math.abs(twice.progress - step(far).progress) < 1e-10);
});

test('reduced motion preserves the illustrated positions', () => {
  for (const actor of [far, near, flyer]) {
    assert.deepEqual(computeActorMotion(actor, target, true), identity);
  }
});
