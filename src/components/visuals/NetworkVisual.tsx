"use client";

import { Canvas, type Frame } from "@/components/visuals/Canvas";
import { fade, INK, MONO, MUTED, noise, PLUM, RULE, SHADE } from "@/components/visuals/palette";
import { TOGO_ASPECT, TOGO_OUTLINE, TOGO_PREFECTURES, TOGO_REGIONS } from "@/data/togo";

type Tower = { x: number; y: number };
type House = { x: number; y: number; tower: number; degree: number };
type Call = { a: number; b: number; at: number };

const CYCLE = 5;
const LOG_UNTIL = 2.6;
const SHADE_FROM = 2.75;
const SHADE_TO = 4.1;

function inside(px: number, py: number, ring: [number, number][]) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) {
      hit = !hit;
    }
  }
  return hit;
}

function centroid(ring: [number, number][]) {
  let x = 0;
  let y = 0;
  for (const p of ring) {
    x += p[0];
    y += p[1];
  }
  return { x: x / ring.length, y: y / ring.length };
}

function build() {
  const random = noise(60713);
  const pick = () => {
    for (let n = 0; n < 500; n += 1) {
      const x = random() * TOGO_ASPECT;
      const y = 0.02 + random() * 0.96;
      if (inside(x, y, TOGO_OUTLINE)) return { x, y };
    }
    return { x: TOGO_ASPECT / 2, y: 0.5 };
  };

  const towers: Tower[] = [];
  for (let i = 0; i < 11; i += 1) towers.push(pick());

  const houses: House[] = [];
  towers.forEach((tower, index) => {
    let placed = 0;
    let guard = 0;
    while (placed < 7 && guard < 400) {
      guard += 1;
      const angle = random() * Math.PI * 2;
      const radius = Math.pow(random(), 0.6) * 0.1;
      const x = tower.x + Math.cos(angle) * radius * 0.7;
      const y = tower.y + Math.sin(angle) * radius;
      if (!inside(x, y, TOGO_OUTLINE)) continue;
      houses.push({ x, y, tower: index, degree: 0 });
      placed += 1;
    }
  });

  const calls: Call[] = [];
  for (let i = 0; i < 78; i += 1) {
    const a = Math.floor(random() * houses.length);
    let b = Math.floor(random() * houses.length);
    if (b === a) b = (b + 7) % houses.length;
    calls.push({ a, b, at: 0.22 + random() * (LOG_UNTIL - 0.45) });
    houses[a].degree += 1;
    houses[b].degree += 1;
  }
  calls.sort((one, two) => one.at - two.at);

  const shades = TOGO_PREFECTURES.map((ring) => {
    const mid = centroid(ring);
    return Math.max(0.05, Math.min(0.95, (1 - mid.y) * 0.82 + random() * 0.3 - 0.05));
  });

  return { towers, houses, calls, shades };
}

const FIELD = build();
const BARS = [0.86, 0.73, 0.6, 0.47, 0.32];

const draw: Frame = (ctx, time, width, height) => {
  const t = time % CYCLE;
  ctx.clearRect(0, 0, width, height);

  const pad = 14;
  const mapH = height - pad * 2 - 16;
  const mapW = mapH * TOGO_ASPECT;
  const mx = pad + 6;
  const my = pad;
  const P = (x: number, y: number) => [mx + x * mapH, my + y * mapH] as const;

  const trace = (ring: [number, number][]) => {
    ctx.beginPath();
    ring.forEach((p, i) => {
      const [x, y] = P(p[0], p[1]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  };

  const shade = Math.max(0, Math.min(1, (t - SHADE_FROM) / (SHADE_TO - SHADE_FROM)));

  TOGO_PREFECTURES.forEach((ring, i) => {
    const mid = centroid(ring);
    const reach = Math.max(0, Math.min(1, (shade - mid.y * 0.55) * 3));
    if (reach > 0) {
      trace(ring);
      ctx.fillStyle = fade(PLUM, 0.07 + FIELD.shades[i] * 0.42 * reach);
      ctx.fill();
    }
    trace(ring);
    ctx.strokeStyle = fade(MUTED, 0.3);
    ctx.lineWidth = 0.5;
    ctx.stroke();
  });

  trace(TOGO_OUTLINE);
  ctx.strokeStyle = fade(INK, 0.75);
  ctx.lineWidth = 1.1;
  ctx.stroke();

  FIELD.calls.forEach((call) => {
    const a = FIELD.houses[call.a];
    const b = FIELD.houses[call.b];
    const age = t - call.at;
    if (age < 0) return;
    const [ax, ay] = P(a.x, a.y);
    const [bx, by] = P(b.x, b.y);
    const live = age < 0.55;
    const run = live ? age / 0.55 : 1;
    const cx = (ax + bx) / 2 + (ay - by) * 0.22;
    const cy = (ay + by) / 2 + (bx - ax) * 0.22;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    if (run >= 1) {
      ctx.quadraticCurveTo(cx, cy, bx, by);
    } else {
      const ex = (1 - run) * ((1 - run) * ax + run * cx) + run * ((1 - run) * cx + run * bx);
      const ey = (1 - run) * ((1 - run) * ay + run * cy) + run * ((1 - run) * cy + run * by);
      ctx.quadraticCurveTo((ax + ex) / 2 + (cx - ax) * 0.3, (ay + ey) / 2 + (cy - ay) * 0.3, ex, ey);
    }
    ctx.strokeStyle = live ? fade(PLUM, 0.75) : fade(SHADE, 0.17);
    ctx.lineWidth = live ? 1.1 : 0.5;
    ctx.stroke();
  });

  FIELD.houses.forEach((house) => {
    const [x, y] = P(house.x, house.y);
    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = fade(INK, 0.5);
    ctx.fill();
  });

  FIELD.towers.forEach((tower) => {
    const [x, y] = P(tower.x, tower.y);
    ctx.beginPath();
    ctx.moveTo(x, y - 4.6);
    ctx.lineTo(x + 3.4, y + 2.6);
    ctx.lineTo(x - 3.4, y + 2.6);
    ctx.closePath();
    ctx.fillStyle = fade(INK, 0.85);
    ctx.fill();
  });

  const bx0 = mx + mapW + 92;
  const bw = width - bx0 - pad - 10;
  const rows = TOGO_REGIONS.length;
  const gap = mapH / rows;
  ctx.font = MONO;
  ctx.textBaseline = "middle";

  TOGO_REGIONS.forEach((region, i) => {
    const y = my + gap * (i + 0.5);
    ctx.textAlign = "right";
    ctx.fillStyle = fade(MUTED, 0.95);
    ctx.fillText(region.name.toUpperCase(), bx0 - 10, y);

    ctx.fillStyle = fade(RULE, 1);
    ctx.fillRect(bx0, y - 4, bw, 8);

    const grow = Math.max(0, Math.min(1, (shade - i * 0.07) * 1.9));
    ctx.fillStyle = fade(PLUM, 0.78);
    ctx.fillRect(bx0, y - 4, bw * BARS[i] * grow, 8);
  });

  ctx.textAlign = "left";
  ctx.fillStyle = fade(MUTED, 0.95);
  ctx.fillText("togo · 37 prefectures · 11 towers", pad, height - 8);
  ctx.textAlign = "right";
  ctx.fillText(
    t < SHADE_FROM ? "logging calls" : "predicted poverty · R² 0.329",
    width - pad,
    height - 8,
  );
};

export function NetworkVisual() {
  return (
    <Canvas
      draw={draw}
      ratio={2.5}
      label="Call records across Togo resolving into a predicted poverty map by prefecture"
    />
  );
}
