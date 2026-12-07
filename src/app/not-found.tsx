import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="column py-32">
      <h1 className="text-4xl">Nothing here</h1>
      <p className="mt-3" style={{ color: "var(--muted)" }}>
        That page does not exist, or it moved.
      </p>
      <p className="mt-8">
        <Link href="/">Back to the start</Link>
      </p>
    </main>
  );
}
