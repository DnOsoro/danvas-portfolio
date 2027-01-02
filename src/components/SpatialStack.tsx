"use client";

import { useState } from "react";

const LAYERS = [
  { label: "03 · Serving & RAG", detail: "FastAPI · Next.js · Vector Search", z: 48 },
  { label: "02 · Warehouse & Metrics", detail: "Star Schema · GHG & LTIFR · Dedup", z: 24 },
  { label: "01 · Ingestion", detail: "Python · PyArrow · MongoDB Atlas", z: 0 },
];

export default function SpatialStack() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onClick={() => setExpanded((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setExpanded((v) => !v);
      }}
      aria-label="Toggle 3D architecture layers"
      className="group relative h-56 w-full max-w-sm cursor-pointer select-none [perspective:1100px]"
    >
      <div className="relative h-full w-full transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateX(52deg)_rotateZ(-28deg)]">
        {LAYERS.map((layer, i) => {
          const offset = expanded ? (2 - i) * 34 : (2 - i) * 10;
          return (
            <div
              key={layer.label}
              style={{
                transform: `translate3d(${expanded ? i * 10 : 0}px, ${-offset}px, ${layer.z}px)`,
              }}
              className="absolute inset-x-0 bottom-6 rounded-card border border-line bg-card px-5 py-4 shadow-sm  transition-all duration-500 ease-out "
            >
              <div className="flex items-center justify-between text-xs font-medium text-[var(--accent)]">
                <span>{layer.label}</span>
                <span className="font-mono text-[11px]">Z+{layer.z}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                {layer.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
