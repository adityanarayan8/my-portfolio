"use client";

import { Canvas, type Frame } from "@/components/visuals/Canvas";
import { fade, INK, MONO, MUTED, noise, RULE, PLUM } from "@/components/visuals/palette";

const CHANNELS = 4;
const BINS = 26;
const LAPS = 30;
const CYCLE = 5;

function wobble(seed: number) {
  const random = noise(seed);
  return Array.from({ length: 1024 }, () => random() * 2 - 1);
}

const GRAIN = [wobble(4001), wobble(4002), wobble(4003), wobble(4004)];

function burst(phase: number, channel: number) {
  const gate = Math.sin(phase * 2.1 + channel * 1.3) * 0.5 + 0.5;
  const corner = Math.pow(Math.sin(phase * 0.52 + channel * 0.8) * 0.5 + 0.5, 3);
  return 0.18 + gate * 0.28 + corner * 0.72;
}

function medianFrequency(progress: number) {
  return 96 - 27 * progress - Math.sin(progress * 11) * 1.6;
}

export const drawFatigue: Frame = (ctx, time, width, height) => {
  const pad = 18;
  const t = time % CYCLE;
  const progress = t / CYCLE;
  const lap = Math.min(LAPS, 1 + Math.floor(progress * LAPS));
  const median = medianFrequency(progress);

  const gutter = 52;
  const traceTop = pad;
  const traceHeight = height * 0.52;
  const laneHeight = traceHeight / CHANNELS;
  const innerWidth = width - pad * 2;
  const traceLeft = pad + gutter;
  const traceWidth = width - pad - traceLeft;

  for (let channel = 0; channel < CHANNELS; channel += 1) {
    const mid = traceTop + laneHeight * (channel + 0.5);
    ctx.strokeStyle = fade(RULE, 1);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(traceLeft, mid);
    ctx.lineTo(width - pad, mid);
    ctx.stroke();

    const grain = GRAIN[channel];
    const amplitude = (laneHeight * 0.42) * (1 - progress * 0.38);
    ctx.strokeStyle = fade(INK, 0.72);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= traceWidth; i += 1) {
      const phase = time * 2.4 + i * 0.045;
      const index = (Math.floor(time * 110) + i * 7 + channel * 97) % grain.length;
      const envelope = burst(phase, channel);
      const value =
        grain[index] * envelope +
        Math.sin(phase * 9.3 + channel) * 0.16 * envelope;
      const y = mid - value * amplitude;
      if (i === 0) ctx.moveTo(traceLeft + i, y);
      else ctx.lineTo(traceLeft + i, y);
    }
    ctx.stroke();

    ctx.font = MONO;
    ctx.fillStyle = fade(MUTED, 0.75);
    ctx.fillText(`emg ${channel + 1}`, pad, mid + 4);
  }

  const specTop = traceTop + traceHeight + 20;
  const specHeight = height - specTop - 26;
  const binWidth = innerWidth / BINS;

  ctx.strokeStyle = fade(RULE, 1);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, specTop + specHeight);
  ctx.lineTo(width - pad, specTop + specHeight);
  ctx.stroke();

  const peak = 0.52 - progress * 0.2;
  for (let bin = 0; bin < BINS; bin += 1) {
    const f = (bin + 0.5) / BINS;
    const shape = Math.exp(-Math.pow((f - peak) / (0.19 - progress * 0.02), 2));
    const ripple = 0.86 + Math.sin(time * 3 + bin * 1.7) * 0.14;
    const value = shape * ripple;
    const barHeight = value * specHeight;
    const x = pad + bin * binWidth;
    ctx.fillStyle = f * 200 < median ? fade(INK, 0.3) : fade(INK, 0.16);
    ctx.fillRect(x, specTop + specHeight - barHeight, binWidth - 1.6, barHeight);
  }

  const markerX = pad + (median / 200) * innerWidth;
  ctx.strokeStyle = fade(PLUM, 0.95);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(markerX, specTop - 4);
  ctx.lineTo(markerX, specTop + specHeight);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(markerX, specTop - 8);
  ctx.lineTo(markerX - 3.6, specTop - 13);
  ctx.lineTo(markerX + 3.6, specTop - 13);
  ctx.closePath();
  ctx.fillStyle = fade(PLUM, 0.95);
  ctx.fill();

  ctx.font = MONO;
  ctx.fillStyle = fade(PLUM, 0.95);
  ctx.fillText(`${median.toFixed(0)} Hz`, markerX + 6, specTop + 4);

  ctx.fillStyle = fade(MUTED, 0.9);
  ctx.fillText("median frequency falls as the forearm fatigues", pad, height - 7);
  ctx.textAlign = "right";
  ctx.fillText(`lap ${lap} / ${LAPS}`, width - pad, height - 7);
  ctx.textAlign = "left";
};

export function FatigueVisual() {
  return (
    <Canvas
      draw={drawFatigue}
      ratio={2.1}
      label="Four channels of muscle signal above a power spectrum whose median frequency drifts down over a stint"
    />
  );
}
