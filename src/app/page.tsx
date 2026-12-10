import { AsciiArt } from "@/components/AsciiArt";
import { Race } from "@/components/Race";
import { Typewriter, type Piece } from "@/components/Typewriter";
import { links, person } from "@/data/content";

const intro: Piece[][] = [
  [
    {
      text: "Hi. I\u2019m Aditya, and I\u2019m from Portland, Oregon. I moved to the Bay to study electrical engineering and computer science at UC Berkeley.",
    },
  ],
  [
    { text: "Previously, I spoke at " },
    { text: "the United Nations HQ in NYC", href: links.unTalk },
    { text: " about a tech education NGO I founded, interned at an " },
    { text: "AI-powered financial research company", href: links.needl },
    { text: ", and developed Enterprise EHR products for a SaaS healthcare startup. Last year, I researched at " },
    { text: "Berkeley\u2019s GOL Lab", href: "/projects/#poverty-prediction" },
    { text: ", and " },
    { text: "worked (under contract) at LG Electronics", href: links.atlas },
    { text: " to streamline data workflows." },
  ],
  [
    {
      text: "Next summer, I will be joining Microsoft as a Software Engineering Intern in their CoreAI division in Redmond, WA.",
    },
  ],
  [
    { text: "Nowadays, I " },
    { text: "love to build new things", href: "/projects/" },
    {
      text: ", work on telemetry software for Cal\u2019s Formula SAE racecar, go hiking, and hit the gym.",
    },
  ],
];

export default function Home() {
  return (
    <main className="column pt-14 pb-10 md:pt-16 md:pb-12">
      <AsciiArt />

      <h1 className="sr-only">{person.name}</h1>

      <div className="mt-12">
        <Typewriter paragraphs={intro} />
      </div>

      <Race />

      <footer className="site-footer" style={{ color: "var(--muted)" }}>
        <span>aditya_narayan[at]berkeley.edu</span>
        <span className="px-3">·</span>
        <a
          className="mark"
          href={links.linkedin}
          rel="me noreferrer"
          target="_blank"
          aria-label="LinkedIn"
        >
          <svg viewBox="2 0 25 25" fill="currentColor" aria-hidden="true">
            <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM2.4 9.5h5.16V21H2.4V9.5zm7.74 0h4.95v1.57h.07c.69-1.24 2.37-2.55 4.88-2.55 5.22 0 6.18 3.23 6.18 7.43V21h-5.16v-4.98c0-1.19-.02-2.72-1.74-2.72-1.75 0-2.02 1.3-2.02 2.63V21h-5.16V9.5z" />
          </svg>
        </a>
        <span className="px-3">·</span>
        <a
          className="mark"
          href={links.github}
          rel="me noreferrer"
          target="_blank"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
          </svg>
        </a>
      </footer>
    </main>
  );
}
