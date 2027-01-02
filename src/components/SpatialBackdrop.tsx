"use client";

import { useEffect, useRef } from "react";

export default function SpatialBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        el.style.transform = `translate3d(0, ${Math.round(y * -0.08)}px, 0)`;
        raf = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        ref={ref}
        className="absolute -inset-24 will-change-transform [transform-style:preserve-3d]"
      >
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 25%, #000 35%, transparent 100%)",
          }}
        />
        <div
          className="absolute -top-32 right-[8%] h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--tint) 0%, transparent 70%)",
            transform: "translate3d(0, 0, -40px)",
          }}
        />
        <div
          className="absolute bottom-[-10rem] left-[5%] h-[26rem] w-[26rem] rounded-full blur-3xl opacity-75"
          style={{
            background: "radial-gradient(circle, var(--tint) 0%, transparent 70%)",
            transform: "translate3d(0, 0, -80px)",
          }}
        />
      </div>
    </div>
  );
}
