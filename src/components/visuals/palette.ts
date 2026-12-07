export const INK = "#16161a";
export const MUTED = "#76767e";
export const RULE = "#e2e2dd";
export const SUN = "#e2561f";
export const DEEP = "#8a2415";
export const NIGHT = "#2f3a63";
export const PLUM = "#5b2a86";
export const SHADE = "#1b1b22";

export const MONO = '500 11px "Source Code Pro", ui-monospace, monospace';

export function fade(hex: string, alpha: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}

export function noise(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
