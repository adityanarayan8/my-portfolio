"use client";

import { Canvas, type Frame } from "@/components/visuals/Canvas";
import { fade, INK, MONO, MUTED, noise, RULE, PLUM } from "@/components/visuals/palette";

type Point = { x: number; y: number };

function buildPoints(): Point[] {
  const random = noise(20250611);
  const points: Point[] = [];
  for (let cluster = 0; cluster < 7; cluster += 1) {
    const cx = 0.1 + random() * 0.8;
    const cy = 0.12 + random() * 0.76;
    const count = 16 + Math.floor(random() * 12);
    for (let i = 0; i < count; i += 1) {
      const angle = random() * Math.PI * 2;
      const radius = Math.pow(random(), 0.55) * 0.135;
      points.push({
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius * 0.78,
      });
    }
  }
  return points.filter(
    (p) => p.x > 0.015 && p.x < 0.985 && p.y > 0.04 && p.y < 0.96,
  );
}

const POINTS = buildPoints();

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

const RANDOM_LINKS = noise(991237);

function buildLinks(near: number, long: number) {
  const close: number[][] = [];
  const far: number[][] = [];
  POINTS.forEach((point, index) => {
    const ranked = POINTS.map((other, j) => ({ j, d: distance(point, other) }))
      .filter((entry) => entry.j !== index)
      .sort((a, b) => a.d - b.d);
    close.push(ranked.slice(0, near).map((entry) => entry.j));
    const reach = ranked.slice(
      Math.floor(ranked.length * 0.2),
      Math.floor(ranked.length * 0.5),
    );
    const jumps: number[] = [];
    for (let i = 0; i < long && reach.length > 0; i += 1) {
      const pick = reach[Math.floor(RANDOM_LINKS() * reach.length)].j;
      if (!jumps.includes(pick)) jumps.push(pick);
    }
    far.push(jumps);
  });
  return { close, far };
}

const LINKS = buildLinks(3, 1);
const NEIGHBOURS = LINKS.close.map((near, index) => [...near, ...LINKS.far[index]]);
const RESULTS = 6;

type Walk = { query: Point; path: number[]; hits: number[] };

function buildWalks(): Walk[] {
  const random = noise(884412);
  const candidates: { walk: Walk; spread: number }[] = [];
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const query = { x: 0.08 + random() * 0.84, y: 0.1 + random() * 0.8 };
    const ranked = POINTS.map((point, index) => ({
      index,
      d: distance(point, query),
    })).sort((a, b) => a.d - b.d);
    const entry = ranked[ranked.length - 1].index;
    const path = [entry];
    let current = entry;
    for (let step = 0; step < 24; step += 1) {
      let best = current;
      let bestDistance = distance(POINTS[current], query);
      for (const candidate of NEIGHBOURS[current]) {
        const d = distance(POINTS[candidate], query);
        if (d < bestDistance) {
          bestDistance = d;
          best = candidate;
        }
      }
      if (best === current) break;
      current = best;
      path.push(current);
    }
    const landed = ranked.findIndex((item) => item.index === current);
    if (path.length < 4 || path.length > 7 || landed > RESULTS) continue;
    candidates.push({
      walk: { query, path, hits: ranked.slice(0, RESULTS).map((hit) => hit.index) },
      spread: ranked[RESULTS - 1].d,
    });
  }
  return candidates
    .sort((a, b) => a.spread - b.spread)
    .slice(0, 4)
    .map((candidate) => candidate.walk);
}

const WALKS = buildWalks();
const HOP = 0.26;
const CYCLE = 5;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

export const drawSearch: Frame = (ctx, time, width, height) => {
  const pad = 20;
  const innerWidth = width - pad * 2;
  const innerHeight = height - pad * 2 - 16;
  const px = (point: Point) => pad + point.x * innerWidth;
  const py = (point: Point) => pad + point.y * innerHeight;

  const walk = WALKS[Math.floor(time / CYCLE) % WALKS.length];
  const t = time % CYCLE;
  const settle = clamp(t / 0.35);
  const hopProgress = (t - 0.4) / HOP;
  const reached = Math.max(0, Math.min(walk.path.length - 1, Math.floor(hopProgress)));
  const walkDone = 0.4 + (walk.path.length - 1) * HOP;
  const reveal = clamp((t - walkDone) / 0.45);
  const exit = clamp((t - (CYCLE - 0.45)) / 0.45);
  const alpha = Math.min(settle, 1 - exit);

  ctx.lineWidth = 1;
  ctx.strokeStyle = fade(RULE, 0.95 * alpha);
  ctx.beginPath();
  for (let i = 0; i < POINTS.length; i += 1) {
    for (const j of LINKS.close[i]) {
      if (j <= i) continue;
      ctx.moveTo(px(POINTS[i]), py(POINTS[i]));
      ctx.lineTo(px(POINTS[j]), py(POINTS[j]));
    }
  }
  ctx.stroke();

  ctx.strokeStyle = fade(RULE, 0.55 * alpha);
  ctx.beginPath();
  for (let i = 0; i < POINTS.length; i += 1) {
    for (const j of LINKS.far[i]) {
      if (j <= i) continue;
      ctx.moveTo(px(POINTS[i]), py(POINTS[i]));
      ctx.lineTo(px(POINTS[j]), py(POINTS[j]));
    }
  }
  ctx.stroke();

  for (const point of POINTS) {
    ctx.fillStyle = fade(MUTED, 0.45 * alpha);
    ctx.beginPath();
    ctx.arc(px(point), py(point), 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const qx = px(walk.query);
  const qy = py(walk.query);

  ctx.lineWidth = 1.6;
  ctx.strokeStyle = fade(INK, 0.85 * alpha);
  ctx.beginPath();
  for (let i = 0; i <= reached; i += 1) {
    const node = POINTS[walk.path[i]];
    if (i === 0) ctx.moveTo(px(node), py(node));
    else {
      const previous = POINTS[walk.path[i - 1]];
      const slide = i === reached ? clamp(hopProgress - (reached - 1) - 1) : 1;
      ctx.moveTo(px(previous), py(previous));
      ctx.lineTo(
        px(previous) + (px(node) - px(previous)) * slide,
        py(previous) + (py(node) - py(previous)) * slide,
      );
    }
  }
  ctx.stroke();

  for (let i = 0; i <= reached; i += 1) {
    const node = POINTS[walk.path[i]];
    ctx.fillStyle = fade(INK, 0.9 * alpha);
    ctx.beginPath();
    ctx.arc(px(node), py(node), 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  const head = POINTS[walk.path[reached]];
  const pulse = 4.5 + Math.sin(time * 7) * 1.4;
  ctx.strokeStyle = fade(PLUM, 0.75 * alpha);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(px(head), py(head), pulse, 0, Math.PI * 2);
  ctx.stroke();

  if (reveal > 0) {
    const far = Math.max(...walk.hits.map((index) => distance(POINTS[index], walk.query)));
    const radius = far * innerWidth * reveal;
    ctx.strokeStyle = fade(PLUM, 0.3 * alpha);
    ctx.setLineDash([3, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(qx, qy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    walk.hits.forEach((index, rank) => {
      const show = clamp(reveal * RESULTS - rank);
      if (show <= 0) return;
      const node = POINTS[index];
      ctx.fillStyle = fade(PLUM, 0.95 * show * alpha);
      ctx.beginPath();
      ctx.arc(px(node), py(node), 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.strokeStyle = fade(PLUM, alpha);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(qx - 5, qy);
  ctx.lineTo(qx + 5, qy);
  ctx.moveTo(qx, qy - 5);
  ctx.lineTo(qx, qy + 5);
  ctx.stroke();

  ctx.font = MONO;
  ctx.fillStyle = fade(MUTED, 0.9);
  ctx.textBaseline = "alphabetic";
  ctx.fillText("22,559 vectors · 384 dim", pad, height - 6);
  const caption = reveal > 0.9 ? `${RESULTS} nearest` : `greedy hop ${reached}`;
  ctx.textAlign = "right";
  ctx.fillText(caption, width - pad, height - 6);
  ctx.textAlign = "left";
};

export function SearchVisual() {
  return (
    <Canvas
      draw={drawSearch}
      ratio={2.5}
      label="A query descending a nearest-neighbour graph until it settles on the closest vectors"
    />
  );
}
