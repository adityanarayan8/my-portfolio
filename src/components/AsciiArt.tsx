"use client";

import { useEffect, useState } from "react";
import { asciiRows } from "@/data/ascii";

const BANDS = [
  "var(--sky-far)",
  "var(--sky-mid)",
  "var(--sky-near)",
  "var(--sun)",
  "var(--deep)",
  "var(--deepest)",
];

const DURATION = 1300;
const STEPS = 30;
const SEED = 0x9e3779b9;
const WIDTH = asciiRows[0].chars.length;

type Run = { text: string; band: number; start: number };

function splitByBand(chars: string, cols: string): Run[] {
  const runs: Run[] = [];
  let start = 0;
  for (let i = 1; i <= chars.length; i += 1) {
    if (i === chars.length || cols[i] !== cols[start]) {
      runs.push({ text: chars.slice(start, i), band: Number(cols[start]), start });
      start = i;
    }
  }
  return runs;
}

function shuffleCells() {
  const order: number[] = [];
  asciiRows.forEach((row, y) => {
    for (let x = 0; x < WIDTH; x += 1) {
      if (row.chars[x] !== " ") order.push(y * WIDTH + x);
    }
  });

  let seed = SEED;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed ^ (seed >>> 15);
    t = Math.imul(t, t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const swap = order[i];
    order[i] = order[j];
    order[j] = swap;
  }

  const at = new Uint8Array(asciiRows.length * WIDTH);
  order.forEach((cell, i) => {
    at[cell] = Math.floor((i / order.length) * STEPS) + 1;
  });
  return at;
}

const ROWS = asciiRows.map((row) => splitByBand(row.chars, row.cols));
const SHOWN_AT = shuffleCells();

function mask(run: Run, y: number, step: number) {
  let out = "";
  for (let i = 0; i < run.text.length; i += 1) {
    out += SHOWN_AT[y * WIDTH + run.start + i] <= step ? run.text[i] : " ";
  }
  return out;
}

export function AsciiArt() {
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let started = 0;

    const draw = (now: number) => {
      if (!started) started = now;
      const next = reduced
        ? STEPS
        : Math.min(STEPS, Math.floor((now - started) / (DURATION / STEPS)));
      setStep(next);
      if (next < STEPS) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const whole = step < 0 || step >= STEPS;

  return (
    <>
      <noscript>
        <style>{".art.is-wait{visibility:visible}"}</style>
      </noscript>

      <div className={step < 0 ? "art is-wait" : "art"} aria-hidden="true">
        {ROWS.map((runs, y) => (
          <div key={y}>
            {runs.map((run) => (
              <span key={run.start} style={{ color: BANDS[run.band] }}>
                {whole ? run.text : mask(run, y, step)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
