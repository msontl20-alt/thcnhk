// src/utils/audio.ts

const SOUND_MUTED_KEY = 'kntt_sound_muted';

class SoundManager {
  private context: AudioContext | null = null;
  private muted = false;

  constructor() {
    try {
      this.muted = typeof window !== 'undefined' && window.localStorage.getItem(SOUND_MUTED_KEY) === 'true';
    } catch {
      this.muted = false;
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(SOUND_MUTED_KEY, String(muted));
      }
    } catch {
      // Ignore storage errors
    }
  }

  private init() {
    try {
      if (!this.context) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.context = new AudioCtx();
        }
      }
      if (this.context && this.context.state === 'suspended') {
        void this.context.resume();
      }
    } catch {
      // Ignore audio initialization errors in restricted environments
    }
  }

  playCorrect() {
    if (this.muted) return;
    this.init();
    if (!this.context) return;

    try {
      const osc = this.context.createOscillator();
      const gain = this.context.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, this.context.currentTime); // C5
      osc.frequency.exponentialRampToValueAtTime(880, this.context.currentTime + 0.1); // A5

      gain.gain.setValueAtTime(0.1, this.context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(this.context.destination);

      osc.start();
      osc.stop(this.context.currentTime + 0.3);
    } catch {
      // Ignore audio errors
    }
  }

  playIncorrect() {
    if (this.muted) return;
    this.init();
    if (!this.context) return;

    try {
      const osc = this.context.createOscillator();
      const gain = this.context.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, this.context.currentTime); // A3

      gain.gain.setValueAtTime(0.1, this.context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(this.context.destination);

      osc.start();
      osc.stop(this.context.currentTime + 0.3);
    } catch {
      // Ignore audio errors
    }
  }

  playTimeUp() {
    if (this.muted) return;
    this.init();
    if (!this.context) return;

    try {
      const now = this.context.currentTime;
      const osc = this.context.createOscillator();
      const gain = this.context.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now); // A4
      osc.frequency.setValueAtTime(329.63, now + 0.14); // E4

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.38);

      osc.connect(gain);
      gain.connect(this.context.destination);

      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Ignore audio errors
    }
  }
}

export const sounds = new SoundManager();
