"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Piece = { text: string; href?: string };

type Placed = Piece & { start: number };

const CHARS_PER_SECOND = 200;
const SENTENCE_PAUSE = 150;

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
  const full = paragraphs
    .map((pieces) => pieces.map((piece) => piece.text).join(""))
    .join("");
  const total = full.length;
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduced ? 1e6 : CHARS_PER_SECOND;
    const pause = reduced ? 0 : SENTENCE_PAUSE;

    let frame = 0;
    let previous = performance.now();
    let carry = 0;
    let hold = 0;
    let shown = 0;

    const step = (now: number) => {
      const delta = now - previous;
      previous = now;

      if (hold > 0) {
        hold = Math.max(0, hold - delta);
      } else {
        carry += (delta / 1000) * speed;
        while (carry >= 1 && shown < total) {
          carry -= 1;
          shown += 1;
          if (pause > 0 && ".?!".includes(full[shown - 1])) {
            hold = pause;
            break;
          }
        }
        setCount(shown);
      }

      if (shown < total) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [full, total]);

  const placed = place(paragraphs);
  const caretPiece = placed
    .flat()
    .find((piece) => count <= piece.start + piece.text.length);

  return (
    <div>
      <noscript>
        <style>{".pending{visibility:visible}.caret{display:none}"}</style>
      </noscript>

      {placed.map((pieces, paragraphIndex) => (
        <p key={pieces[0].text} className={paragraphIndex === 0 ? "" : "mt-5"}>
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
