import type { Metadata } from "next";
import { BackLink, EntryList } from "@/components/EntryList";
import { experience } from "@/data/content";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Berkeley Formula Racing, UC Berkeley School of Information, LG Electronics NOVA, HealthGraph.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <main className="column py-16 md:py-24">
      <BackLink />

      <h1 className="mt-10 text-xl font-medium">Experience</h1>

      <EntryList entries={experience} />
    </main>
  );
}
