"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    src: "/steering/01.webp",
    alt: "Surface EMG sensors taped along a forearm and hand",
    w: 1323,
    h: 1189,
  },
  {
    src: "/steering/02.webp",
    alt: "A driver in a helmet and racing suit at the track",
    w: 788,
    h: 1400,
  },
  {
    src: "/steering/03.webp",
    alt: "The steering wheel resting on the nose of the car",
    w: 788,
    h: 1400,
  },
  {
    src: "/steering/04.webp",
    alt: "The car on a wet practice track at Formula SAE Michigan",
    w: 1400,
    h: 788,
  },
];

const HOLD = 3800;

export function SteeringSlides() {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const observer = new IntersectionObserver((entries) => {
      setRunning(entries[0].isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % SLIDES.length),
      HOLD,
    );
    return () => window.clearTimeout(timer);
  }, [index, running]);

  return (
    <div ref={ref}>
      <div className="slides-frame">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={slide.w}
            height={slide.h}
            className={i === index ? "is-on" : undefined}
          />
        ))}
      </div>

      <div className="slides-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={slide.alt}
            aria-current={i === index}
            className={i === index ? "is-on" : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
