import bgmSrc from "../assets/sound.mp3";

class SoundFX {
  on = true;
  private ctx: AudioContext | null = null;
  private bgm: HTMLAudioElement | null = null;

  private ensureBgm(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.bgm) {
      const audio = new Audio(bgmSrc);
      audio.loop = true;
      audio.volume = 0.25;
      audio.preload = "auto";
      this.bgm = audio;
    }
    return this.bgm;
  }

  startBgm() {
    if (!this.on) return;
    const audio = this.ensureBgm();
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => {
        // Autoplay may be blocked until the first user gesture
      });
    }
  }

  stopBgm() {
    if (!this.bgm) return;
    this.bgm.pause();
  }

  setEnabled(enabled: boolean) {
    this.on = enabled;
    if (enabled) {
      this.startBgm();
    } else {
      this.stopBgm();
    }
  }

  private getContext(): AudioContext | null {
    if (!this.on) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private beep(
    freq: number,
    dur = 0.08,
    type: OscillatorType = "triangle",
    vol = 0.06,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur);
  }

  click() {
    this.startBgm();
    this.beep(540, 0.06, "sine", 0.07);
  }

  drop(isOrganik: boolean) {
    this.startBgm();
    this.beep(isOrganik ? 587 : 494, 0.07, "triangle", 0.08);
    this.beep(isOrganik ? 784 : 659, 0.09, "triangle", 0.07, 0.05);
  }

  typeTick() {
    this.beep(720, 0.02, "sine", 0.018);
  }

  chime() {
    this.startBgm();
    this.beep(523.25, 0.08, "triangle", 0.07, 0);
    this.beep(659.25, 0.08, "triangle", 0.07, 0.07);
    this.beep(783.99, 0.13, "triangle", 0.08, 0.14);
  }
}

export const sfx = new SoundFX();
