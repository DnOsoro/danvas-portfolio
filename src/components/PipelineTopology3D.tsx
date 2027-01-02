"use client";

import { useState, type PointerEvent } from "react";

const LAYERS = [
  {
    id: "ingestion",
    stage: "01 · Data Ingestion",
    shortLabel: "01 · Ingestion",
    stack: "Python · SQL · REST APIs · Apache Airflow · Data Extraction",
  },
  {
    id: "processing",
    stage: "02 · Processing & Transformation",
    shortLabel: "02 · Processing",
    stack: "Python · Pandas · PySpark · dbt · Data Cleaning · Deduplication · Validation",
  },
  {
    id: "storage",
    stage: "03 · Storage & Data Warehousing",
    shortLabel: "03 · Storage",
    stack: "PostgreSQL · DuckDB · Parquet · Data Lakes · Data Warehouses · Delta Lake",
  },
  {
    id: "analytics",
    stage: "04 · Analytics & Intelligence",
    shortLabel: "04 · Analytics",
    stack: "Power BI · Tableau · SQL Analytics · Dashboards · KPI Reporting · RAG · LLMs",
  },
  {
    id: "delivery",
    stage: "05 · Delivery & Deployment",
    shortLabel: "05 · Delivery",
    stack: "FastAPI · REST APIs · Next.js · Docker · AWS · Interactive Applications",
  },
];

export default function PipelineTopology3D() {
  const [activeId, setActiveId] = useState(LAYERS[2].id);
  const [tilt, setTilt] = useState({ rx: 56, rz: -34 });

  const active = LAYERS.find((l) => l.id === activeId) ?? LAYERS[2];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: 56 - ny * 10,
      rz: -34 + nx * 14,
    });
  };

  const resetTilt = () => setTilt({ rx: 56, rz: -34 });

  return (
    <div className="rounded-card border border-line bg-card p-6 md:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="label">System Architecture</p>
          <p className="mt-1 text-sm text-ink-muted">
            End-to-end data engineering, analytics and applied AI workflow.
          </p>

          <div className="mt-6 rounded-card border border-line bg-canvas p-4">
            <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">
              {active.stage}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {active.stack}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {LAYERS.map((layer) => {
              const selected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-canvas text-ink-muted hover:border-brand hover:text-ink"
                  }`}
                >
                  {layer.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="relative flex h-80 w-full items-center justify-center overflow-hidden rounded-card border border-line bg-canvas/60 select-none lg:col-span-6"
          style={{ perspective: "1100px" }}
        >
          <div
            className="relative h-44 w-72 transition-transform duration-200 ease-out motion-reduce:transition-none"
            style={{
              transformStyle: "preserve-3d",
              transform: `translateY(28px) rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)`,
            }}
          >
            {/* Subtle vertical spine connecting the 5 layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-px -translate-x-1/2 -translate-y-1/2 bg-brand/35"
              style={{ transform: "rotateX(-90deg) translateY(-64px)" }}
            />

            {LAYERS.map((layer, i) => {
              const selected = layer.id === active.id;
              const zOffset = i * 26 + (selected ? 14 : 0);
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  style={{
                    transform: `translate3d(0, 0, ${zOffset}px)`,
                    zIndex: i + 1,
                  }}
                  className={`absolute inset-0 flex items-center justify-between rounded-card border px-4 text-left transition-all duration-300 ${
                    selected
                      ? "border-brand bg-tint shadow-md ring-1 ring-brand/40"
                      : "border-line bg-card/95 hover:border-brand/70"
                  }`}
                >
                  <span className="text-xs font-semibold tracking-wide text-ink">
                    {layer.stage}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    0{i + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
