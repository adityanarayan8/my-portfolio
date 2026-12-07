"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photos } from "@/data/photos";

const GAP = 4;
const MIN_ROWS = 2;
const MAX_ROWS = 9;

type Tile = { src: string; alt: string; width: number; height: number };
type Row = { key: string; height: number; tiles: Tile[] };

function split(ratios: number[], parts: number) {
  const n = ratios.length;
  const sums = [0];
  for (let i = 0; i < n; i += 1) sums.push(sums[i] + ratios[i]);

  const worst: number[][] = [];
  const cut: number[][] = [];
  for (let k = 0; k <= parts; k += 1) {
    worst.push(new Array<number>(n + 1).fill(Infinity));
    cut.push(new Array<number>(n + 1).fill(0));
  }
  worst[0][0] = 0;

  for (let k = 1; k <= parts; k += 1) {
    for (let i = k; i <= n; i += 1) {
      for (let j = k - 1; j < i; j += 1) {
        const cost = Math.max(worst[k - 1][j], sums[i] - sums[j]);
        if (cost < worst[k][i]) {
          worst[k][i] = cost;
          cut[k][i] = j;
        }
      }
    }
  }

  const groups: number[][] = [];
  let end = n;
  for (let k = parts; k >= 1; k -= 1) {
    const start = cut[k][end];
    const group: number[] = [];
    for (let i = start; i < end; i += 1) group.push(i);
    groups.unshift(group);
    end = start;
  }
  return groups;
}

function layout(width: number, height: number): Row[] {
  const ratios = photos.map((photo) => photo.w / photo.h);
  const limit = Math.min(MAX_ROWS, photos.length);
  let best: Row[] = [];
  let bestStretch = Infinity;

  for (let parts = Math.min(MIN_ROWS, limit); parts <= limit; parts += 1) {
    const groups = split(ratios, parts);
    const heights = groups.map((group) => {
      const spread = group.reduce((sum, i) => sum + ratios[i], 0);
      return (width - GAP * (group.length - 1)) / spread;
    });
    const natural = heights.reduce((sum, h) => sum + h, 0);
    const squeeze = (height - GAP * (parts - 1)) / natural;
    const stretch = squeeze > 1 ? squeeze : 1 / squeeze;
    if (stretch >= bestStretch) continue;

    bestStretch = stretch;
    best = groups.map((group, r) => {
      const h = heights[r];
      const tiles = group.map((i) => ({
        src: photos[i].src,
        alt: photos[i].alt,
        width: ratios[i] * h,
        height: h * squeeze,
      }));
      return { key: photos[group[0]].src, height: h * squeeze, tiles };
    });
  }

  return best;
}

function Padlock({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 64 80" width="54" height="68" fill="none" aria-hidden="true">
      <path
        d="M18 34 V22 a14 14 0 0 1 28 0 V34"
        stroke="var(--text)"
        strokeWidth="5"
        strokeLinecap="round"
        className={open ? "shackle is-open" : "shackle"}
      />
      <rect x="10" y="34" width="44" height="36" rx="5" fill="var(--text)" />
      <circle cx="32" cy="49" r="4.5" fill="var(--bg)" />
      <rect x="30" y="50" width="4" height="10" rx="2" fill="var(--bg)" />
    </svg>
  );
}

export function Collage({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unlock = window.setTimeout(() => setOpen(true), 260);
    const reveal = window.setTimeout(() => setShowGrid(true), 900);
    return () => {
      window.clearTimeout(unlock);
      window.clearTimeout(reveal);
    };
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      const area = entries[0].contentRect;
      if (area.width > 0 && area.height > 0) {
        setBox({ w: area.width, h: area.height });
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const rows = box ? layout(box.w, box.h) : [];

  return (
    <div
      ref={stageRef}
      className="collage"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery"
    >
      <button className="collage-close" onClick={onClose} type="button">
        close
      </button>

      <div className={showGrid ? "unlock is-done" : "unlock"}>
        <Padlock open={open} />
      </div>

      <div className={showGrid ? "collage-frame is-in" : "collage-frame"}>
        {rows.map((row) => (
          <div key={row.key} className="collage-row" style={{ height: row.height }}>
            {row.tiles.map((tile) => (
              <figure
                key={tile.src}
                style={{ width: tile.width, height: tile.height }}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes={`${Math.ceil(tile.width)}px`}
                />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
