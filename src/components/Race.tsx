"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Collage } from "@/components/Collage";
import { F1Car } from "@/components/F1Car";
import { startEngine } from "@/components/engine";

const CAR_WIDTH = 172;
const DURATION = 5520;
const PUFF_EVERY = 17;
const LOOK = 3;
const LOOP_SLOW = 0.34;
const LOOP_EXIT = 1.5;
const LOOP_A = 0.31;
const LOOP_B = 0.75;
const SAMPLES = 700;

function smoother(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function shape() {
  const span = 1000;
  const ds = 0.6;
  const climb = (-17 * Math.PI) / 180;
  const exit = (10 * Math.PI) / 180;
  const pts: { x: number; y: number }[] = [];
  let x = 0;
  let y = 0;
  for (let s = 0; s <= span; s += ds) {
    const base =
      climb * smoother(s / (0.3 * span)) +
      (exit - climb) * smoother((s - 0.76 * span) / (0.24 * span));
    const turn = -Math.PI * 2 * smoother((s - LOOP_A * span) / ((LOOP_B - LOOP_A) * span));
    const theta = base + turn;
    x += Math.cos(theta) * ds;
    y += Math.sin(theta) * ds;
    pts.push({ x, y });
  }
  return { pts, ds, span };
}

const SHAPE = shape();

function buildPath(width: number, height: number) {
  const { pts, span } = SHAPE;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const scale = Math.min(
    (width + 700) / (maxX - minX),
    (height * 0.74) / (maxY - minY),
  );
  const ox = (width - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = height * 0.53 - ((maxY - minY) * scale) / 2 - minY * scale;

  const first = pts[0];
  const second = pts[1];
  const last = pts[pts.length - 1];
  const prev = pts[pts.length - 2];

  const sx = first.x * scale + ox;
  const sy = first.y * scale + oy;
  const ex = last.x * scale + ox;
  const ey = last.y * scale + oy;

  const inAng = Math.atan2(second.y - first.y, second.x - first.x);
  const outAng = Math.atan2(last.y - prev.y, last.x - prev.x);
  const lead = Math.max(120, (sx + 320) / Math.max(0.2, Math.cos(inAng)));
  const trail = Math.max(120, (width + 320 - ex) / Math.max(0.2, Math.cos(outAng)));

  const parts: string[] = [
    `M ${(sx - Math.cos(inAng) * lead).toFixed(1)} ${(sy - Math.sin(inAng) * lead).toFixed(1)}`,
  ];
  for (const p of pts) {
    parts.push(`L ${(p.x * scale + ox).toFixed(1)} ${(p.y * scale + oy).toFixed(1)}`);
  }
  parts.push(
    `L ${(ex + Math.cos(outAng) * trail).toFixed(1)} ${(ey + Math.sin(outAng) * trail).toFixed(1)}`,
  );

  return {
    d: parts.join(" "),
    loopFrom: lead + LOOP_A * span * scale,
    loopTo: lead + LOOP_B * span * scale,
  };
}

function sstep(a: number, b: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function speedAt(s: number, total: number, loopFrom: number, loopTo: number) {
  const accel = 0.4 + 0.6 * sstep(0, Math.min(460, total * 0.16), s);
  const margin = (loopTo - loopFrom) * 0.42;
  const inLoop =
    sstep(loopFrom - margin, loopFrom + margin, s) *
    (1 - sstep(loopTo - margin, loopTo + margin, s));
  const half = (loopFrom + loopTo) / 2;
  const back = loopTo - half;
  const boost =
    1 +
    (LOOP_EXIT - 1) *
      sstep(half, half + back * 0.4, s) *
      (1 - sstep(loopTo, loopTo + back * 0.6, s));
  return accel * (1 - (1 - LOOP_SLOW) * inLoop) * boost;
}

export function Race() {
  const [racing, setRacing] = useState(false);
  const [gallery, setGallery] = useState(false);
  const [runs, setRuns] = useState(0);
  const [mirrored, setMirrored] = useState(false);
  const carRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!racing) return;
    const car = carRef.current;
    const smoke = smokeRef.current;
    if (!car || !smoke) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const spec = buildPath(width, height);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", spec.d);
    const total = path.getTotalLength();
    const loopFrom = spec.loopFrom;
    const loopTo = spec.loopTo;

    const marks = new Float64Array(SAMPLES + 1);
    const stride = total / SAMPLES;
    let clock = 0;
    for (let i = 1; i <= SAMPLES; i += 1) {
      const mid = (i - 0.5) * stride;
      clock += stride / speedAt(mid, total, loopFrom, loopTo);
      marks[i] = clock;
    }
    const span = marks[SAMPLES];

    const distanceAt = (p: number) => {
      const want = p * span;
      let lo = 0;
      let hi = SAMPLES;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (marks[mid] < want) lo = mid + 1;
        else hi = mid;
      }
      if (lo === 0) return 0;
      const a = marks[lo - 1];
      const b = marks[lo];
      const f = b > a ? (want - a) / (b - a) : 0;
      return (lo - 1 + f) * stride;
    };

    const engine = startEngine();

    let frame = 0;
    let lastPuff = 0;
    let started = 0;

    const step = (now: number) => {
      if (!started) started = now;
      const p = Math.min(1, Math.max(0, (now - started) / DURATION));
      const at = distanceAt(p);
      engine?.update(speedAt(at, total, loopFrom, loopTo));
      const point = path.getPointAtLength(at);
      const back = path.getPointAtLength(Math.max(0, at - LOOK));
      const fwd = path.getPointAtLength(Math.min(total, at + LOOK));
      const angle = (Math.atan2(fwd.y - back.y, fwd.x - back.x) * 180) / Math.PI;

      const px = mirrored ? width - point.x : point.x;
      const py = point.y;
      car.style.transform = mirrored
        ? `translate3d(${px}px, ${py}px, 0) rotate(${-angle}deg) scale(-1, 1) translate(-50%, -50%)`
        : `translate3d(${px}px, ${py}px, 0) rotate(${angle}deg) translate(-50%, -50%)`;

      if (now - lastPuff > PUFF_EVERY && p < 0.97) {
        lastPuff = now;
        const radians = (angle * Math.PI) / 180;
        const dirX = (mirrored ? -1 : 1) * Math.cos(radians);
        const dirY = Math.sin(radians);
        const tailX = px - dirX * CAR_WIDTH * 0.44;
        const tailY = py - dirY * CAR_WIDTH * 0.44;

        for (let i = 0; i < 3; i += 1) {
          const spread = (Math.random() - 0.5) * 13;
          const puff = document.createElement("span");
          puff.className = "puff";
          puff.style.left = `${tailX - dirY * spread - dirX * Math.random() * 9}px`;
          puff.style.top = `${tailY + dirX * spread - dirY * Math.random() * 9}px`;
          const life = 1.3 + Math.random() * 1.1;
          puff.style.setProperty("--size", `${8 + Math.random() * 8}px`);
          puff.style.setProperty("--grow", `${2.6 + Math.random() * 2.4}`);
          puff.style.setProperty("--alpha", `${0.16 + Math.random() * 0.16}`);
          puff.style.setProperty("--life", `${life}s`);
          puff.style.setProperty("--drift", `${-dirX * 26 + (Math.random() - 0.5) * 26}px`);
          puff.style.setProperty("--rise", `${-16 - Math.random() * 26}px`);
          smoke.appendChild(puff);
          window.setTimeout(() => puff.remove(), life * 1000);
        }
      }

      if (p < 1) frame = requestAnimationFrame(step);
      else setRacing(false);
    };

    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      engine?.stop();
      smoke.replaceChildren();
    };
  }, [racing, mirrored]);

  const go = useCallback(() => {
    if (racing || gallery) return;
    setMirrored(runs % 2 === 1);
    setRacing(true);
    setRuns((n) => n + 1);
  }, [racing, gallery, runs]);

  return (
    <div className="mt-12">
      <div className="track" aria-hidden="true" style={{ color: "var(--rule)" }}>
        {"=".repeat(300)}
      </div>

      <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
        <button
          type="button"
          onClick={go}
          className="underline underline-offset-4"
          style={{ textDecorationThickness: "0.055em" }}
        >
          let&rsquo;s race
        </button>

        {runs > 0 ? (
          <button
            type="button"
            onClick={() => setGallery(true)}
            className="unlock-key"
            aria-label="Open the photo gallery"
            title="open the gallery"
          >
            <svg viewBox="0 0 24 30" width="13" height="16" fill="none" aria-hidden="true">
              <path
                d="M7 13 V8 a5 5 0 0 1 10 0"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <rect x="3.5" y="13" width="17" height="14" rx="2.4" fill="currentColor" />
              <circle cx="12" cy="19" r="1.9" fill="var(--bg)" />
            </svg>
          </button>
        ) : null}
      </p>

      {racing ? (
        <div className="race" aria-hidden="true">
          <div ref={smokeRef} />
          <div ref={carRef} className="race-car">
            <F1Car width={CAR_WIDTH} />
          </div>
        </div>
      ) : null}

      {gallery ? <Collage onClose={() => setGallery(false)} /> : null}
    </div>
  );
}
