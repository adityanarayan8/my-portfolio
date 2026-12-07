"use client";

import { Canvas, type Frame } from "@/components/visuals/Canvas";
import { fade, INK, MONO, MUTED, noise, PLUM } from "@/components/visuals/palette";

const COLS = 54;
const ROWS = 22;
const PATCH = { cx: 0.455, cy: 0.63, rx: 0.075, ry: 0.23 };

function luminance(u: number, v: number, random: () => number) {
  const head = Math.hypot((u - 0.42) / 0.1, (v - 0.4) / 0.27);
  const jaw = Math.hypot((u - 0.42) / 0.088, (v - 0.64) / 0.2);
  const shoulder = Math.hypot((u - 0.42) / 0.3, (v - 1.26) / 0.62);
  let value = 0.1 + 0.07 * v;
  if (head < 1) value += 0.6 * (1 - head * head * 0.5);
  if (jaw < 1) value += 0.32 * (1 - jaw * 0.6);
  if (shoulder < 1) value += 0.36 * (1 - shoulder);
  value += 0.04 * Math.sin(u * 44) * Math.cos(v * 17);
  value += random() * 0.035;
  return Math.max(0, Math.min(1, value));
}

function buildField() {
  const random = noise(7714329);
  const base: number[][] = [];
  for (let row = 0; row < ROWS; row += 1) {
    const line: number[] = [];
    for (let col = 0; col < COLS; col += 1) {
      line.push(luminance((col + 0.5) / COLS, (row + 0.5) / ROWS, random));
    }
    base.push(line);
  }

  const edges: number[][] = [];
  let peak = 0;
  for (let row = 0; row < ROWS; row += 1) {
    const line: number[] = [];
    for (let col = 0; col < COLS; col += 1) {
      const right = base[row][Math.min(COLS - 1, col + 1)];
      const down = base[Math.min(ROWS - 1, row + 1)][col];
      const edge =
        Math.abs(base[row][col] - right) + Math.abs(base[row][col] - down);
      peak = Math.max(peak, edge);
      line.push(edge);
    }
    edges.push(line);
  }

  const residual: number[][] = [];
  const grain = noise(5150021);
  for (let row = 0; row < ROWS; row += 1) {
    const line: number[] = [];
    for (let col = 0; col < COLS; col += 1) {
      const u = (col + 0.5) / COLS;
      const v = (row + 0.5) / ROWS;
      const reach = Math.hypot((u - PATCH.cx) / PATCH.rx, (v - PATCH.cy) / PATCH.ry);
      const inside = Math.max(0, 1 - Math.pow(reach, 2.6));
      const level =
        (edges[row][col] / peak) * 0.55 +
        grain() * 0.07 +
        inside * (0.5 + grain() * 0.22);
      line.push(Math.min(1, level));
    }
    residual.push(line);
  }

  return { base, residual };
}

const FIELD = buildField();
const CYCLE = 5;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

export const drawForensics: Frame = (ctx, time, width, height) => {
  const pad = 18;
  const bottom = 22;
  const innerWidth = width - pad * 2;
  const innerHeight = height - pad - bottom;
  const cellW = innerWidth / COLS;
  const cellH = innerHeight / ROWS;

  const t = time % CYCLE;
  const sweep = clamp((t - 0.25) / 2.25);
  const flagged = clamp((t - 2.65) / 0.35);
  const score = clamp((t - 3.0) / 1.0);
  const exit = clamp((t - (CYCLE - 0.45)) / 0.45);
  const alpha = Math.min(clamp(t / 0.25), 1 - exit);
  const edge = pad + sweep * innerWidth;

  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      const x = pad + col * cellW;
      const y = pad + row * cellH;
      const centre = x + cellW / 2;
      const revealed = centre < edge;
      const level = FIELD.residual[row][col];

      if (!revealed) {
        ctx.fillStyle = fade(INK, (0.26 * FIELD.base[row][col] + 0.03) * alpha);
        ctx.fillRect(x, y, cellW - 0.7, cellH - 0.7);
        continue;
      }

      const heat = Math.pow(level, 0.78);
      ctx.fillStyle =
        level > 0.48
          ? fade(PLUM, heat * 0.92 * alpha)
          : fade(INK, heat * 0.72 * alpha);
      ctx.fillRect(x, y, cellW - 0.7, cellH - 0.7);
    }
  }

  if (sweep > 0 && sweep < 1) {
    ctx.strokeStyle = fade(INK, 0.6 * alpha);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(edge, pad);
    ctx.lineTo(edge, pad + innerHeight);
    ctx.stroke();
  }

  if (flagged > 0) {
    const x = pad + (PATCH.cx - PATCH.rx * 1.3) * innerWidth;
    const y = pad + (PATCH.cy - PATCH.ry * 1.2) * innerHeight;
    const w = PATCH.rx * 2.6 * innerWidth;
    const h = PATCH.ry * 2.4 * innerHeight;
    ctx.strokeStyle = fade(PLUM, 0.85 * flagged * alpha);
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(x, y, w, h);
    ctx.setLineDash([]);
    ctx.font = MONO;
    ctx.fillStyle = fade(PLUM, 0.95 * flagged * alpha);
    ctx.fillText("resaved region", x, y - 5);
  }

  ctx.font = MONO;
  ctx.fillStyle = fade(MUTED, 0.9);
  ctx.fillText("error level analysis · 8 × 8 blocks", pad, height - 7);

  const barW = 92;
  const barX = width - pad - barW;
  const barY = height - 13;
  ctx.strokeStyle = fade(MUTED, 0.5);
  ctx.lineWidth = 1;
  ctx.strokeRect(barX, barY, barW, 5);
  ctx.fillStyle = fade(PLUM, 0.9);
  ctx.fillRect(barX, barY, barW * 0.75 * score, 5);
  ctx.fillStyle = fade(MUTED, 0.9);
  ctx.textAlign = "right";
  ctx.fillText(`${Math.round(75 * score)}% fake`, barX - 8, height - 7);
  ctx.textAlign = "left";
};

export function ForensicsVisual() {
  return (
    <Canvas
      draw={drawForensics}
      ratio={2.5}
      label="A compression residual sweeping across an image until an edited region lights up"
    />
  );
}
