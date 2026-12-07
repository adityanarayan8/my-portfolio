type Engine = { update: (rev: number) => void; stop: () => void };

export function startEngine(): Engine | null {
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;

  let ctx: AudioContext;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  void ctx.resume().catch(() => {});

  const now = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0, now);
  out.gain.linearRampToValueAtTime(0.1, now + 0.2);
  out.connect(ctx.destination);

  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < curve.length; i += 1) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(x * 1.5);
  }
  shaper.curve = curve;
  shaper.connect(out);

  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.setValueAtTime(900, now);
  tone.Q.value = 1.1;
  tone.connect(shaper);

  const partials = [1, 2, 3, 4.5].map((ratio, i) => {
    const osc = ctx.createOscillator();
    osc.type = i === 0 ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(70 * ratio, now);
    const gain = ctx.createGain();
    gain.gain.value = 0.5 / (i + 1.4);
    osc.connect(gain).connect(tone);
    osc.start(now);
    return { osc, ratio };
  });

  const frames = Math.floor(ctx.sampleRate * 0.5);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
  const hiss = ctx.createBufferSource();
  hiss.buffer = buffer;
  hiss.loop = true;
  const hissBand = ctx.createBiquadFilter();
  hissBand.type = "bandpass";
  hissBand.frequency.setValueAtTime(1500, now);
  hissBand.Q.value = 0.7;
  const hissGain = ctx.createGain();
  hissGain.gain.value = 0.025;
  hiss.connect(hissBand).connect(hissGain).connect(out);
  hiss.start(now);

  let stopped = false;

  return {
    update(rev: number) {
      if (stopped || ctx.state === "closed") return;
      const t = ctx.currentTime;
      try {
      const base = 58 + rev * 150;
        partials.forEach(({ osc, ratio }) => {
          osc.frequency.setTargetAtTime(base * ratio, t, 0.05);
        });
        tone.frequency.setTargetAtTime(620 + rev * 2600, t, 0.07);
        hissBand.frequency.setTargetAtTime(900 + rev * 2200, t, 0.08);
        hissGain.gain.setTargetAtTime(0.015 + rev * 0.025, t, 0.08);
      } catch {
        stopped = true;
      }
    },
    stop() {
      if (stopped) return;
      stopped = true;
      if (ctx.state === "closed") return;
      try {
        const t = ctx.currentTime;
        out.gain.cancelScheduledValues(t);
        out.gain.setValueAtTime(out.gain.value, t);
        out.gain.linearRampToValueAtTime(0, t + 0.28);
        partials.forEach(({ osc }) => osc.stop(t + 0.32));
        hiss.stop(t + 0.32);
      } catch {
      }
      window.setTimeout(() => {
        if (ctx.state !== "closed") void ctx.close().catch(() => {});
      }, 600);
    },
  };
}
