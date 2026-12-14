class SoundFX {
  on = true;
  private ctx: AudioContext | null = null;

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
    this.beep(540, 0.06, "sine", 0.07);
  }

  drop(isOrganik: boolean) {
    this.beep(isOrganik ? 587 : 494, 0.07, "triangle", 0.08);
    this.beep(isOrganik ? 784 : 659, 0.09, "triangle", 0.07, 0.05);
  }

  typeTick() {
    this.beep(720, 0.02, "sine", 0.018);
  }

  chime() {
    this.beep(523.25, 0.08, "triangle", 0.07, 0);
    this.beep(659.25, 0.08, "triangle", 0.07, 0.07);
    this.beep(783.99, 0.13, "triangle", 0.08, 0.14);
  }
}

export const sfx = new SoundFX();
