"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Piece = { text: string; href?: string };

type Placed = Piece & { start: number };

const DELAY = 750;
const DURATION = 750;

function place(paragraphs: Piece[][]): Placed[][] {
  let cursor = 0;
  return paragraphs.map((pieces) =>
    pieces.map((piece) => {
      const placed = { ...piece, start: cursor };
      cursor += piece.text.length;
      return placed;
    }),
  );
}

export function Typewriter({ paragraphs }: { paragraphs: Piece[][] }) {
  const total = paragraphs.reduce(
    (sum, pieces) => sum + pieces.reduce((n, piece) => n + piece.text.length, 0),
    0,
  );
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let started = 0;

    const step = (now: number) => {
      if (!started) started = now;
      const elapsed = now - started - DELAY;
      const shown = reduced
        ? total
        : Math.min(total, Math.max(0, Math.round((elapsed / DURATION) * total)));
      setCount(shown);
      if (shown < total) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [total]);

  const placed = place(paragraphs);
  const caretPiece = placed
    .flat()
    .find((piece) => count <= piece.start + piece.text.length);

  return (
    <div>
      <noscript>
        <style>{".pending{visibility:visible}.caret{display:none}"}</style>
      </noscript>

      {placed.map((pieces, index) => (
        <p key={pieces[0].text} className={index === 0 ? "" : "mt-5"}>
          {pieces.map((piece) => {
            const shown = Math.min(
              Math.max(count - piece.start, 0),
              piece.text.length,
            );
            const pending = piece.text.slice(shown);
            const body = (
              <>
                {piece.text.slice(0, shown)}
                {piece === caretPiece && count < total ? (
                  <span className="caret" />
                ) : null}
                {pending ? <span className="pending">{pending}</span> : null}
              </>
            );

            if (!piece.href) {
              return <span key={piece.text}>{body}</span>;
            }

            return piece.href.startsWith("http") ? (
              <a
                key={piece.text}
                href={piece.href}
                rel="noreferrer"
                target="_blank"
              >
                {body}
              </a>
            ) : (
              <Link key={piece.text} href={piece.href}>
                {body}
              </Link>
            );
          })}
        </p>
      ))}
    </div>
  );
}
