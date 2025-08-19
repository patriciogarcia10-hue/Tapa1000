/** Wizard ambient music engine (royalty‑free, synthesized) */
export interface WizardAudioEngine {
  start: (vol?: number) => void;
  stop: () => void;
  setVolume: (v: number) => void;
}

export function createWizardAudioEngine(): WizardAudioEngine {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timer: any = null;
  let step = 0;
  let currentVol = 0.06;
  const midi = [62, 65, 67, 69, 72, 74]; // D Dorian: D4 F4 G4 A4 C5 D5
  const toFreq = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

  function playNote(m: number) {
    if (!ctx || !master) return;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = toFreq(m);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0, ctx.currentTime);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1800;

    o.connect(lp);
    lp.connect(g);
    g.connect(master);

    const t = ctx.currentTime;
    g.gain.linearRampToValueAtTime(0.18, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

    o.start(t);
    o.stop(t + 1.25);
  }

  return {
    start(vol = 0.06) {
      if (ctx) return; // already running
      currentVol = vol;
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = currentVol;
      master.connect(ctx.destination);
      timer = setInterval(() => {
        step = (step + 1) % midi.length;
        // arpeggio pattern with occasional jump
        const jump = Math.random() < 0.25 ? 2 : 1;
        playNote(midi[(step + jump) % midi.length]);
      }, 1500);
    },
    stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (ctx) {
        ctx.close();
      }
      ctx = null;
      master = null;
      step = 0;
    },
    setVolume(v: number) {
      currentVol = v;
      if (master) master.gain.value = currentVol;
    },
  };
}
