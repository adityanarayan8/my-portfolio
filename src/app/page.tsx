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
        <a className="plain" href={`mailto:${links.email}`}>
          aditya_narayan[at]berkeley.edu
        </a>
        <span className="px-3">·</span>
        <a href={links.linkedin} rel="me noreferrer" target="_blank">
          linkedin
        </a>
        <span className="px-3">·</span>
        <a href={links.github} rel="me noreferrer" target="_blank">
          github
        </a>
      </footer>
    </main>
  );
}
