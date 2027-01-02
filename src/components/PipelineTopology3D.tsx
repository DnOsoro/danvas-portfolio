"use client";

import { useState } from "react";

const LAYERS = [
  {
    id: "ingest",
    stage: "01 · Ingestion",
    title: "Connectors & Deduplication",
    stack: "Python · REST APIs · Airflow · Data Quality Logs",
    z: 0,
  },
  {
    id: "warehouse",
    stage: "02 · Storage",
    title: "Lakehouse & Star Schemas",
    stack: "DuckDB · Delta Lake · PostgreSQL · Partitioned Parquet",
    z: 1,
  },
  {
    id: "ai",
    stage: "03 · Retrieval",
    title: "RAG & Semantic Layer",
    stack: "Vector Search · Text-to-SQL · FastAPI · Grounded Citations",
    z: 2,
  },
  {
    id: "bi",
    stage: "04 · Delivery",
    title: "Executive BI & Apps",
    stack: "Power BI · DAX · Next.js · KPI Telemetry",
    z: 3,
  },
];

export default function PipelineTopology3D() {
  const [activeId, setActiveId] = useState(LAYERS[1].id);
  const active = LAYERS.find((l) => l.id === activeId) ?? LAYERS[1];

  return (
    <div className="rounded-card border border-line bg-card p-6 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-md">
          <p className="label">System Architecture</p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-ink">
            {active.title}
          </h3>
          <p className="mt-2 text-sm text-ink-muted">{active.stack}</p>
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
                  {layer.stage}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="relative h-56 w-full max-w-md select-none"
          style={{ perspective: "900px" }}
        >
          <div
            className="relative mx-auto h-full w-full"
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(54deg) rotateZ(-36deg)",
            }}
          >
            {LAYERS.map((layer, i) => {
              const selected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  style={{
                    transform: `translate3d(0, 0, ${i * 28 + (selected ? 10 : 0)}px)`,
                  }}
                  className={`absolute inset-x-6 top-8 flex h-24 items-center justify-between rounded-card border px-5 text-left transition-all duration-300 ${
                    selected
                      ? "border-brand bg-tint shadow-sm"
                      : "border-line bg-canvas/90 hover:border-brand/60"
                  }`}
                >
                  <span className="text-xs font-semibold tracking-wide text-ink">
                    {layer.stage}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {layer.id}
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
