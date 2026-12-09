"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ProjectCopy } from "@/components/ProjectCopy";
import { Figures } from "@/components/visuals/Figures";
import { SearchVisual } from "@/components/visuals/SearchVisual";
import { SteeringCollage, SteeringExtra } from "@/components/visuals/SteeringCollage";
import { projects, type Project, type Span } from "@/data/content";

const visuals = {
  search: SearchVisual,
  fatigue: SteeringCollage,
};

const extras: Partial<Record<"search" | "fatigue", React.ComponentType>> = {
  fatigue: SteeringExtra,
};

const ratios = {
  search: 2.5,
  fatigue: 1.667,
};

const BASE = 600;

function plain(spans: Span[]) {
  return spans.map((span) => span.text).join("");
}

function Mark() {
  return (
    <svg className="ie-mark" viewBox="0 0 24 24" aria-hidden="true">
      <ellipse
        cx="12"
        cy="15"
        rx="11"
        ry="4.4"
        fill="none"
        stroke="#f0b429"
        strokeWidth="2.4"
        transform="rotate(-20 12 15)"
      />
      <text
        x="12"
        y="18.2"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="19"
        fontWeight="700"
        fill="#1b60bd"
      >
        e
      </text>
    </svg>
  );
}

function Panel({ project }: { project: Project }) {
  const figures = project.figures;
  const Visual = project.visual ? visuals[project.visual] : null;
  const Extra = project.visual ? extras[project.visual] : null;
  return (
    <div className="project">
      {figures ? <Figures items={figures.slice(0, 1)} /> : Visual ? <Visual /> : null}
      <ProjectCopy project={project} />
      {figures && figures.length > 1 ? <Figures items={figures.slice(1)} /> : null}
      {Extra ? <Extra /> : null}
    </div>
  );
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

  return (
    <>
      <ul className="browse">
        {projects.map((project, i) => {
          const Visual = project.visual ? visuals[project.visual] : null;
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
                  ) : Visual && project.visual ? (
                    <div
                      style={
                        {
                          "--ih": BASE / ratios[project.visual],
                        } as React.CSSProperties
                      }
                    >
                      <Visual />
                    </div>
                  ) : null}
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

      {current ? (
        <div className="ie-wrap" onClick={() => setOpen(null)}>
          <div
            className="ie"
            role="dialog"
            aria-modal="true"
            aria-label={plain(current.name)}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="ie-title">
              <span className="ie-badge" aria-hidden="true">
                <Mark />
              </span>
              <span className="ie-caption">
                {plain(current.name)} - Microsoft Internet Explorer
              </span>
              <span className="ie-buttons">
                <button
                  type="button"
                  className="ie-btn"
                  aria-label="Minimize"
                  onClick={() => setOpen(null)}
                >
                  <span className="ie-min" />
                </button>
                <button
                  type="button"
                  className="ie-btn"
                  aria-label="Restore"
                  onClick={() => setOpen(null)}
                >
                  <span className="ie-max" />
                </button>
                <button
                  type="button"
                  className="ie-btn is-close"
                  aria-label="Close"
                  onClick={() => setOpen(null)}
                >
                  &#10005;
                </button>
              </span>
            </div>

            <div className="ie-menu" aria-hidden="true">
              <span>File</span>
              <span>Edit</span>
              <span>View</span>
              <span>Favorites</span>
              <span>Tools</span>
              <span>Help</span>
            </div>

            <div className="ie-tools" aria-hidden="true">
              <span className="ie-tool">
                <b>&#8592;</b> Back
              </span>
              <span className="ie-tool is-off">
                <b>&#8594;</b> Forward
              </span>
              <span className="ie-rule" />
              <span className="ie-tool">
                <b>&#10005;</b>
              </span>
              <span className="ie-tool">
                <b>&#8635;</b>
              </span>
              <span className="ie-tool">
                <b>&#8962;</b> Home
              </span>
              <span className="ie-throb">
                <Mark />
              </span>
            </div>

            <div className="ie-address">
              <span className="ie-label" aria-hidden="true">
                Address
              </span>
              <span className="ie-field">
                <span className="ie-fav" aria-hidden="true">
                  <Mark />
                </span>
                <span className="ie-href">
                  anarayan.dev/projects/#{current.anchor}
                </span>
              </span>
              <span className="ie-go" aria-hidden="true">
                Go
              </span>
            </div>

            <div className="ie-tabs">
              {projects.map((project, i) => (
                <div
                  key={project.anchor}
                  className={i === open ? "ie-tab is-on" : "ie-tab"}
                >
                  <button
                    type="button"
                    className="ie-face"
                    aria-current={i === open}
                    onClick={() => setOpen(i)}
                  >
                    <span className="ie-favicon">{project.index}</span>
                    <span className="ie-name">{plain(project.name)}</span>
                  </button>
                  {i === open ? (
                    <button
                      type="button"
                      className="ie-x"
                      aria-label="Close tab"
                      onClick={() => setOpen(null)}
                    >
                      &times;
                    </button>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="ie-page">
              <Panel project={current} />
            </div>

            <div className="ie-status" aria-hidden="true">
              <span>Done</span>
              <span className="ie-zone">Internet</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
