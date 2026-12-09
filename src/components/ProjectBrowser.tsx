"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ProjectCopy } from "@/components/Typed";
import { ForensicsVisual } from "@/components/visuals/ForensicsVisual";
import { InoculationFigures } from "@/components/visuals/InoculationFigures";
import { NetworkVisual } from "@/components/visuals/NetworkVisual";
import { SearchVisual } from "@/components/visuals/SearchVisual";
import { SteeringCollage } from "@/components/visuals/SteeringCollage";
import { projects, type Span } from "@/data/content";

const visuals = {
  search: SearchVisual,
  network: NetworkVisual,
  forensics: ForensicsVisual,
  fatigue: SteeringCollage,
  inoculation: InoculationFigures,
};

const ratios = {
  search: 2.5,
  network: 2.5,
  forensics: 2.5,
  fatigue: 1.667,
  inoculation: 2.28,
};

const BASE = 600;

function plain(spans: Span[]) {
  return spans.map((span) => span.text).join("");
}

export function ProjectBrowser() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (!anchor) return;
    const found = projects.findIndex((project) => project.anchor === anchor);
    if (found < 0) return;
    const frame = requestAnimationFrame(() => setOpen(found));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const current = open === null ? null : projects[open];
  const Current = current ? visuals[current.visual] : null;

  return (
    <>
      <ul className="browse">
        {projects.map((project, i) => {
          const Visual = visuals[project.visual];
          return (
            <li key={project.anchor} id={project.anchor}>
              <div
                className="browse-row"
                role="button"
                tabIndex={0}
                onClick={() => setOpen(i)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setOpen(i);
                  }
                }}
              >
                <div className="browse-thumb" aria-hidden="true">
                  {project.card?.image ? (
                    <Image
                      src={project.card.image.src}
                      alt=""
                      width={project.card.image.w}
                      height={project.card.image.h}
                      className={project.card.image.contain ? "is-fit" : undefined}
                    />
                  ) : (
                    <div
                      style={
                        {
                          "--ih": BASE / ratios[project.visual],
                        } as React.CSSProperties
                      }
                    >
                      <Visual />
                    </div>
                  )}
                </div>

                <div className="browse-copy">
                  <p className="browse-head">
                    <span className="browse-index">{project.index}</span>
                    <span className="browse-meta">{project.period}</span>
                  </p>
                  <p className="browse-name">
                    {project.card?.title ?? plain(project.name)}
                  </p>
                  <p className="browse-summary">
                    {project.card?.summary ?? project.summary}
                  </p>
                  <span className="browse-go" aria-hidden="true">
                    &rarr;
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {current && Current ? (
        <div className="chrome-wrap" onClick={() => setOpen(null)}>
          <div
            className="chrome"
            role="dialog"
            aria-modal="true"
            aria-label={plain(current.name)}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="chrome-top">
              <div className="chrome-tabs">
                {projects.map((project, i) => (
                  <div
                    key={project.anchor}
                    className={i === open ? "chrome-tab is-on" : "chrome-tab"}
                  >
                    <button
                      type="button"
                      className="chrome-face"
                      aria-current={i === open}
                      onClick={() => setOpen(i)}
                    >
                      <span className="chrome-favicon">{project.index}</span>
                      <span className="chrome-title">{plain(project.name)}</span>
                    </button>
                    {i === open ? (
                      <button
                        type="button"
                        className="chrome-x"
                        aria-label="Close tab"
                        onClick={() => setOpen(null)}
                      >
                        &times;
                      </button>
                    ) : null}
                  </div>
                ))}
                <span className="chrome-new" aria-hidden="true">
                  +
                </span>
              </div>

              <div className="chrome-buttons">
                <button
                  type="button"
                  className="chrome-win chrome-min"
                  aria-label="Minimize"
                  onClick={() => setOpen(null)}
                >
                  <span />
                </button>
                <button
                  type="button"
                  className="chrome-win chrome-max"
                  aria-label="Restore"
                  onClick={() => setOpen(null)}
                >
                  <span />
                </button>
                <button
                  type="button"
                  className="chrome-win chrome-shut"
                  aria-label="Close"
                  onClick={() => setOpen(null)}
                >
                  &#10005;
                </button>
              </div>
            </div>

            <div className="chrome-bar">
              <span className="chrome-nav" aria-hidden="true">
                <span>&#8249;</span>
                <span>&#8250;</span>
                <span>&#8635;</span>
              </span>
              <span className="chrome-url">
                <span className="chrome-href">
                  anarayan.dev/projects/#{current.anchor}
                </span>
                <span className="chrome-star" aria-hidden="true">
                  &#9734;
                </span>
              </span>
              <span className="chrome-menu" aria-hidden="true">
                &#9776;
              </span>
            </div>

            <div className="chrome-page">
              <div className="project">
                <Current />
                <ProjectCopy project={current} />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
