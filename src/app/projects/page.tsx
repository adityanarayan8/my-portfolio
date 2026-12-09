import type { Metadata } from "next";
import { BackLink } from "@/components/EntryList";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { TypedHeading } from "@/components/Typed";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Semantic search over NASA technical reports, deepfake detection from compression artifacts, and driver fatigue measured in the frequency domain.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="column py-16 md:py-24">
      <BackLink />

      <TypedHeading title="Projects" />

      <ProjectBrowser />
    </main>
  );
}
