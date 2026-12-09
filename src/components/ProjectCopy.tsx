import { Fragment } from "react";
import type { Project, Span } from "@/data/content";

function run(spans: Span[]) {
  return spans.map((span, i) => {
    const inner = span.bold ? <strong>{span.text}</strong> : span.text;
    return (
      <Fragment key={`${i}-${span.text}`}>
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
}

export function PageHeading({ title }: { title: string }) {
  return <h1 className="mt-10 text-xl font-medium">{title}</h1>;
}

export function ProjectCopy({ project }: { project: Project }) {
  return (
    <div>
      <p className="project-index">
        <span>{project.index}</span>
        <span className="px-3">{project.period}</span>
      </p>

      {project.label ? <p className="project-label">{project.label}</p> : null}
      <h2 className="project-name">{run(project.name)}</h2>
      <p className="project-summary">{project.summary}</p>

      {project.body.map((paragraph, i) => (
        <p key={paragraph[0].text} className={i === 0 ? "mt-3" : "mt-5"}>
          {run(paragraph)}
        </p>
      ))}
    </div>
  );
}
