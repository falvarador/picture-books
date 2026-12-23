import assert from 'node:assert/strict';
import { test } from 'node:test';
import { StoryMixer } from '../src/features/story-reader/story-mixer.ts';

function createMixer() {
  const gains = [];
  const sources = [];
  const mixer = new StoryMixer({
    currentTime: 0,
    createGain() {
      const gain = {
        value: 1,
        cancelScheduledValues() {},
        setValueAtTime(value) { this.value = value; },
        linearRampToValueAtTime(value) { this.value = value; },
      };
      gains.push(gain);
      return { gain, connect() {}, disconnect() {} };
    },
    createBufferSource() {
      return {
        connect() {}, disconnect() {},
        start() { sources.push(this); },
        stop() { this.stopped = true; },
      };
    },
    async decodeAudioData() { return { duration: 2 }; },
  });
  return { mixer, gains, sources };
}

test('a failed download can be retried and concurrent requests share one decode', async t => {
  const { mixer } = createMixer();
  const request = t.mock.method(globalThis, 'fetch', async () => new Response('audio'));
  request.mock.mockImplementationOnce(async () => { throw new TypeError('offline'); });
  assert.equal(await mixer.preload('cue'), null);
  const retry = mixer.preload('cue');
  assert.equal(retry, mixer.preload('cue'));
  assert.ok(await retry);
  assert.equal(request.mock.callCount(), 2);
});

test('late downloads cannot start a track after a page change or pause', async t => {
  const { mixer, sources } = createMixer();
  t.mock.method(globalThis, 'fetch', async () => new Response('audio'));
  const pending = [mixer.play('cue'), mixer.setAmbience('forest')];
  mixer.silence();
  await Promise.all(pending);
  assert.equal(sources.length, 0);
});

test('shared loops continue under a single cue and only the latest cue restores the mix', async t => {
  const { mixer, sources, gains: [master, background] } = createMixer();
  t.mock.method(globalThis, 'fetch', async () => new Response('audio'));
  mixer.setVolume(1);
  assert.equal(master.value, .28);
  await mixer.setAmbience('brook');
  mixer.leaveScene();
  await mixer.setAmbience('brook');
  await mixer.play('stones');
  await mixer.play('stones');
  assert.equal(sources.length, 3);
  assert.equal(sources[0].loop, true);
  assert.equal(sources[1].stopped, true);
  sources[1].onended();
  assert.equal(background.value, .4);
  sources[2].onended();
  assert.equal(background.value, 1);
  mixer.silence();
  assert.equal(master.value, 0);
});
