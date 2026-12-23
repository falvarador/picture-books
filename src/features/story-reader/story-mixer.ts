interface Track {
  url: string;
  source: AudioBufferSourceNode;
  gain: GainNode;
}

function fade(param: AudioParam, target: number, now: number, seconds: number) {
  const level = param.value;
  param.cancelScheduledValues(now);
  param.setValueAtTime(level, now);
  param.linearRampToValueAtTime(target, now + seconds);
}

/** A continuous background and one foreground action, both under the reader's volume cap. */
export class StoryMixer {
  private master: GainNode;
  private background: GainNode;
  private loop?: Track;
  private cue?: Track;
  private loopVersion = 0;
  private cueVersion = 0;
  private buffers = new Map<string, Promise<AudioBuffer | null>>();

  private context: AudioContext;

  constructor(context: AudioContext) {
    this.context = context;
    this.master = context.createGain();
    this.master.gain.value = 0;
    this.master.connect(context.destination);
    this.background = context.createGain();
    this.background.connect(this.master);
  }

  setVolume(volume: number) {
    fade(this.master.gain, Math.max(0, Math.min(.28, volume)), this.context.currentTime, .08);
  }

  // Keep only recent decodes. A 28-second stereo loop can occupy over 10 MB.
  preload(url: string) {
    const cached = this.buffers.get(url);
    if (cached) return cached;
    const buffer = fetch(url).then(async response => {
      if (!response.ok) return null;
      return this.context.decodeAudioData(await response.arrayBuffer());
    }).catch(() => null);
    this.buffers.set(url, buffer);
    // A lost mobile connection must not cache silence for the rest of the story.
    void buffer.then(decoded => {
      if (!decoded && this.buffers.get(url) === buffer) this.buffers.delete(url);
    });
    if (this.buffers.size > 4) this.buffers.delete(this.buffers.keys().next().value!);
    return buffer;
  }

  private start(url: string, buffer: AudioBuffer, loop: boolean): Track {
    const source = this.context.createBufferSource();
    const gain = this.context.createGain();
    source.buffer = buffer;
    source.loop = loop;
    source.connect(gain);
    gain.connect(loop ? this.background : this.master);
    const now = this.context.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(loop ? .64 : .95, now + (loop ? 1.25 : .026));
    if (!loop) {
      gain.gain.setValueAtTime(.95, now + Math.max(.026, buffer.duration - .16));
      gain.gain.linearRampToValueAtTime(0, now + buffer.duration);
    }
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (this.cue?.source === source) {
        this.cue = undefined;
        fade(this.background.gain, 1, this.context.currentTime, .68);
      }
    };
    source.start();
    return { url, source, gain };
  }

  private release(track: Track | undefined, seconds: number) {
    if (!track) return;
    const now = this.context.currentTime;
    fade(track.gain.gain, 0, now, seconds);
    track.source.stop(now + seconds);
  }

  async setAmbience(url?: string) {
    const version = ++this.loopVersion;
    if (this.loop?.url === url) return;
    const buffer = url && await this.preload(url);
    if (version !== this.loopVersion) return;
    this.release(this.loop, 1.25);
    this.loop = url && buffer ? this.start(url, buffer, true) : undefined;
  }

  async play(url: string) {
    const version = ++this.cueVersion;
    const buffer = await this.preload(url);
    if (!buffer || version !== this.cueVersion) return;
    this.release(this.cue, .045);
    fade(this.background.gain, .4, this.context.currentTime, .115);
    this.cue = this.start(url, buffer, false);
  }

  leaveScene() {
    // Invalidate slow requests, including when the next scene has no sound.
    this.loopVersion++;
    this.cueVersion++;
    this.release(this.cue, .1);
    this.cue = undefined;
    fade(this.background.gain, 1, this.context.currentTime, .5);
  }

  silence() {
    this.leaveScene();
    this.setVolume(0);
    this.release(this.loop, .1);
    this.loop = undefined;
  }

  close() {
    this.silence();
    this.buffers.clear();
    void this.context.close();
  }
}
