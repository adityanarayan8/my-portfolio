import { asciiRows } from "@/data/ascii";

const BANDS = [
  "var(--sky-far)",
  "var(--sky-mid)",
  "var(--sky-near)",
  "var(--sun)",
  "var(--deep)",
  "var(--deepest)",
];

function splitByBand(chars: string, cols: string) {
  const runs: { text: string; band: number }[] = [];
  let start = 0;
  for (let i = 1; i <= chars.length; i += 1) {
    if (i === chars.length || cols[i] !== cols[start]) {
      runs.push({ text: chars.slice(start, i), band: Number(cols[start]) });
      start = i;
    }
  }
  return runs;
}

export function AsciiArt() {
  return (
    <div className="art" aria-hidden="true">
      {asciiRows.map((row, y) => (
        <div key={y}>
          {splitByBand(row.chars, row.cols).map((run, i) => (
            <span key={i} style={{ color: BANDS[run.band] }}>
              {run.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
