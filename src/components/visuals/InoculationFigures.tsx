import Image from "next/image";

const FIGURES = [
  {
    src: "/inoculation/main.webp",
    w: 1600,
    h: 701,
    alt: "Bar chart: the tag appears in 99.7% of answers after standard fine-tuning and 0% after inoculation fine-tuning, while the TL;DR line survives in 99.7% and 98%",
    caption:
      "Main run, 200 examples. Requesting the tag during training drops it from 99.7% of answers to none, and the TL;DR line survives either way.",
  },
  {
    src: "/inoculation/size.webp",
    w: 1600,
    h: 604,
    alt: "Three line charts across 25 to 400 training examples, showing the tag rate, the TL;DR rate and mean log probability of the tag for standard and inoculation fine-tuning",
    caption:
      "From 4 to 50 training steps. The tag rate stays at zero under inoculation as the wanted format keeps rising, and log P(tag) stays near the base model.",
  },
];

export function InoculationFigures() {
  return (
    <div className="figures">
      {FIGURES.map((figure) => (
        <figure key={figure.src}>
          <Image
            src={figure.src}
            alt={figure.alt}
            width={figure.w}
            height={figure.h}
          />
          <figcaption>{figure.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
