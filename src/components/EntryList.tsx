import Link from "next/link";
import type { Entry } from "@/data/content";

export function BackLink() {
  return (
    <Link
      href="/"
      className="no-underline"
      style={{ color: "var(--muted)" }}
      aria-label="Back to home"
    >
      &larr;
    </Link>
  );
}

export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="mt-12">
      {entries.map((entry) => (
        <article key={entry.org} className="mt-10 first:mt-0">
          <h2 className="font-medium">
            {entry.href ? (
              <a href={entry.href} rel="noreferrer" target="_blank">
                {entry.org}
              </a>
            ) : (
              entry.org
            )}
          </h2>
          <p style={{ color: "var(--muted)" }}>
            {entry.role} <span className="px-1">·</span> {entry.period}
          </p>
          <p className="mt-2">{entry.note}</p>
        </article>
      ))}
    </div>
  );
}
