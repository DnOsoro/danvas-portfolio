import Link from "next/link";
import Image from "next/image";
import { CvMenu } from "@/components/CvMenu";
import { siteConfig, projects, principles, stackGroups } from "@/data/portfolio";

const homeCards: Record<
  string,
  { subtitle: string; description: string; highlight?: string; note?: string; tags: string[] }
> = {
  "bata-sustainability-intelligence": {
    subtitle: "AI-powered sustainability analytics and reporting platform.",
    description:
      "An integrated analytics solution for supplier performance, environmental emissions, corrective actions and occupational safety, featuring interactive KPI dashboards and natural-language analysis.",
    tags: ["Python", "FastAPI", "Next.js", "PostgreSQL", "NVIDIA Nemotron", "MsingiAI Voices"],
    note: "Developed as a sustainability analytics assessment prototype using synthetic training data.",
  },
  "auspify-internship-de": {
    subtitle: "End-to-end data engineering and AI analytics platform.",
    description:
      "Engineered a complete analytical pipeline from raw CSV ingestion through Parquet storage, PostgreSQL warehousing and dbt transformations to an interactive analytics platform with a grounded AI analyst.",
    highlight: "8,786 records · 17 dbt models · 88 tests · 8 sources",
    tags: ["Python", "SeaweedFS", "PostgreSQL", "dbt", "Next.js", "NVIDIA Nemotron"],
  },
  "openstore-ai-analytics": {
    subtitle: "Conversational analytics backed by governed SQL.",
    description:
      "Built a layered PostgreSQL data pipeline and an AI-powered analytical interface that translates natural-language questions into guarded, read-only SQL queries and visual insights.",
    tags: ["PostgreSQL", "Pandera", "FastAPI", "SQL Guardrails", "Gemini", "Vercel"],
  },
  "rag-research-assistant": {
    subtitle: "Evidence-grounded research and document intelligence.",
    description:
      "Developed a hybrid retrieval system enabling users to query scientific papers in natural language and receive contextual, source-cited answers using semantic and lexical retrieval.",
    tags: ["Python", "FastAPI", "ChromaDB", "BM25", "RRF", "Gemini", "Streamlit"],
  },
};

export default function HomePage() {
  return (
    <>
      <section className="py-12 md:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
            <div className="max-w-2xl">
              <p className="label">
                {siteConfig.name} · {siteConfig.shortRole}
              </p>
              <h1 className="display mt-3">{siteConfig.headline}</h1>
              <p className="body-lg mt-4 text-ink-muted">{siteConfig.bio}</p>
              <p className="body mt-3 text-ink-muted">{siteConfig.bioSecondary}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-hover sm:w-auto"
                >
                  View Selected Work
                </a>
                <CvMenu className="w-full sm:w-auto" />
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full border border-line-strong bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand hover:text-brand sm:w-auto"
                >
                  Get in Touch
                </Link>
              </div>

              <div className="mt-6 space-y-1 text-sm text-ink-muted">
                <p>
                  <span className="inline-flex items-center gap-2 font-semibold text-ink">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
                    {siteConfig.availabilityLabel}
                  </span>{" "}
                  {siteConfig.availabilityDetail}
                </p>
                <p className="pl-4 text-xs text-ink-subtle">{siteConfig.location}</p>
              </div>
            </div>

            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-tint-border bg-tint ring-4 ring-tint sm:h-36 sm:w-36 md:h-40 md:w-40">
              <Image
                src="/images/headshot.jpeg"
                alt="Danvas Osoro"
                fill
                priority
                sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 160px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-[var(--space-section-default)]">
        <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label">Selected Work</p>
              <h2 className="h2 mt-2">Four projects demonstrating end-to-end engineering, analytical problem-solving and applied AI.</h2>
            </div>
            <Link href="/work" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover">
              <span>View all {projects.length} case studies</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => {
              const card = homeCards[project.slug];
              const number = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={project.slug}
                  className="group flex h-full flex-col rounded-card border border-line bg-card p-6 transition-all duration-200 hover:border-line-strong hover:shadow-[0_12px_32px_-20px_rgb(15_23_42/0.25)] md:p-7"
                >
                  <p className="font-mono text-xs font-semibold text-brand">
                    {number} — {project.title}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">
                    {card?.subtitle ?? project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {card?.description ?? project.summary}
                  </p>

                  {card?.highlight && (
                    <p className="mt-4 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs font-semibold text-ink">
                      {card.highlight}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(card?.tags ?? project.stack).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {card?.note && (
                    <p className="mt-3 text-xs italic text-ink-subtle">{card.note}</p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
                    <Link href={`/work/${project.slug}`} className="text-brand hover:text-brand-hover">
                      Case Study
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand hover:text-brand-hover"
                      >
                        Live Demo →
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-brand"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="py-[var(--space-section-compact)]">
        <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label">Engineering Philosophy</p>
              <h2 className="h2 mt-2">How I approach data problems</h2>
            </div>
            <Link href="/about" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover">
              <span>Read background</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title} className="rounded-card border border-line bg-card p-5">
                <p className="font-mono text-xs font-semibold text-brand">{p.number}.</p>
                <h3 className="mt-1 text-sm font-semibold text-ink">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{p.description}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-line pt-10">
            <p className="label">Technical Stack</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stackGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-sm font-semibold text-ink">{group.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-line bg-card px-3 py-1 text-xs text-ink-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-[var(--space-section-compact)]">
        <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
          <div className="flex flex-col gap-6 rounded-panel border border-tint-border bg-tint p-7 sm:flex-row sm:items-center sm:justify-between md:p-10">
            <div className="max-w-xl">
              <p className="label">Contact</p>
              <h2 className="h2 mt-2">Let&apos;s Build Something Meaningful.</h2>
              <p className="body mt-3 text-ink-muted">
                Interested in engineering dependable data platforms, improving analytical workflows or developing intelligent data applications?
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                Open to remote opportunities and technically challenging collaborations.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-hover"
              >
                Get in Touch
              </Link>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-ink hover:text-brand"
              >
                GitHub →
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-ink hover:text-brand"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
