"use client";

import { useEffect, useRef } from "react";

export type Frame = (
  ctx: CanvasRenderingContext2D,
  time: number,
  width: number,
  height: number,
) => void;

export function Canvas({
  draw,
  ratio,
  label,
}: {
  draw: Frame;
  ratio: number;
  label: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let running = false;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = Math.round(width / ratio);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = (seconds: number) => {
      ctx.clearRect(0, 0, width, height);
      draw(ctx, seconds, width, height);
    };

    const loop = (now: number) => {
      paint(now / 1000);
      if (running) frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    resize();
    paint(reduced ? 4.1 : performance.now() / 1000);

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) start();
      else stop();
    });
    observer.observe(canvas);

    const onResize = () => {
      resize();
      paint(reduced ? 4.1 : performance.now() / 1000);
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [draw, ratio]);

  return <canvas ref={ref} className="visual" role="img" aria-label={label} />;
}
