import type { Metadata } from "next";
import { BackLink } from "@/components/EntryList";
import { ProjectCopy, TypedHeading } from "@/components/Typed";
import { ForensicsVisual } from "@/components/visuals/ForensicsVisual";
import { NetworkVisual } from "@/components/visuals/NetworkVisual";
import { SearchVisual } from "@/components/visuals/SearchVisual";
import { SteeringCollage } from "@/components/visuals/SteeringCollage";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Semantic search over NASA technical reports, deepfake detection from compression artifacts, and driver fatigue measured in the frequency domain.",
  alternates: { canonical: "/projects" },
};

const visuals = {
  search: SearchVisual,
  network: NetworkVisual,
  forensics: ForensicsVisual,
  fatigue: SteeringCollage,
};

export default function ProjectsPage() {
  return (
    <main className="column py-16 md:py-24">
      <BackLink />

      <TypedHeading title="Projects" />

      <div className="mt-14">
        {projects.map((project) => {
          const Visual = visuals[project.visual];
          return (
            <article key={project.anchor} id={project.anchor} className="project">
              <Visual />

              <ProjectCopy project={project} />

            </article>
          );
        })}
      </div>
    </main>
  );
}
