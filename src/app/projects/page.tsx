import type { Metadata } from "next";
import { BackLink } from "@/components/EntryList";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { PageHeading } from "@/components/ProjectCopy";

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

      <PageHeading title="Projects" />

      <ProjectBrowser />
    </main>
  );
}
