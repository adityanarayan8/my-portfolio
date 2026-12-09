"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { Project, Span } from "@/data/content";

const CPS = 430;

function useTyped(total: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let started = 0;

    const step = (now: number) => {
      if (!started) started = now;
      const shown = reduced
        ? total
        : Math.min(total, Math.floor(((now - started) / 1000) * CPS));
      setCount(shown);
      if (shown < total) frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        frame = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [total]);

  return { ref, count };
}

function Slice({
  text,
  start,
  count,
}: {
  text: string;
  start: number;
  count: number;
}) {
  const shown = Math.min(Math.max(count - start, 0), text.length);
  const pending = text.slice(shown);
  return (
    <>
      {text.slice(0, shown)}
      {pending ? <span className="pending">{pending}</span> : null}
    </>
  );
}

export function TypedHeading({ title }: { title: string }) {
  const { ref, count } = useTyped(title.length);
  return (
    <div ref={ref}>
      <h1 className="mt-10 text-xl font-medium">
        <Slice text={title} start={0} count={count} />
      </h1>
    </div>
  );
}

export function ProjectCopy({ project }: { project: Project }) {
  const blocks: Span[][] = [
    [{ text: project.index }],
    [{ text: project.period }],
    [{ text: project.label }],
    project.name,
    [{ text: project.summary }],
    ...project.body,
    project.stack.map((item) => ({ text: item })),
  ];

  const bodyAt = 5;
  const stackAt = bodyAt + project.body.length;

  const offsets: number[][] = [];
  let cursor = 0;
  for (const block of blocks) {
    const marks: number[] = [];
    for (const span of block) {
      marks.push(cursor);
      cursor += span.text.length;
    }
    offsets.push(marks);
  }

  const { ref, count } = useTyped(cursor);

  const at = (b: number) =>
    blocks[b].map((span, i) => {
      const start = offsets[b][i];
      const text = <Slice text={span.text} start={start} count={count} />;
      const inner = span.bold ? <strong>{text}</strong> : text;
      return (
        <Fragment key={start}>
          {span.href ? (
            <a href={span.href} target="_blank" rel="noreferrer">
              {inner}
            </a>
          ) : (
            inner
          )}
        </Fragment>
      );
    });

  return (
    <div ref={ref}>
      <p className="project-index">
        <span>{at(0)}</span>
        <span className="px-3">{at(1)}</span>
      </p>

      {project.label ? <p className="project-label">{at(2)}</p> : null}
      <h2 className="project-name">{at(3)}</h2>
      <p className="project-summary">{at(4)}</p>

      {project.body.map((paragraph, i) => (
        <p key={offsets[bodyAt + i][0]} className={i === 0 ? "mt-3" : "mt-5"}>
          {at(bodyAt + i)}
        </p>
      ))}

      <p className="project-stack">
        {project.stack.map((item, i) => (
          <span key={item}>
            <Slice text={item} start={offsets[stackAt][i]} count={count} />
          </span>
        ))}
      </p>
    </div>
  );
}
