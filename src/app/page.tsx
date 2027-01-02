import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, projects, stackGroups } from "@/data/portfolio";
import TiltCard from "@/components/TiltCard";
import PipelineTopology3D from "@/components/PipelineTopology3D";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas text-ink transition-colors">
      {/* HERO */}
      <section className="mx-auto w-full max-w-[var(--layout-max-width)] px-4 sm:px-6 lg:px-8 pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium tracking-wide text-ink-muted">
              {siteConfig.name} — {siteConfig.location}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-6xl">
              Data pipelines, analytics systems, and applied AI.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              {siteConfig.bio}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href="#work"
                className="rounded-full bg-brand px-6 py-3 text-white transition hover:bg-brand-hover"
              >
                View selected work
              </a>
              <Link
                href="/contact"
                className="text-ink underline decoration-line underline-offset-4 transition hover:decoration-brand hover:text-brand"
              >
                Get in touch
              </Link>
              <a
                href="/cv/Danvas-Osoro-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted transition hover:text-brand"
              >
                CV <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <div className="relative h-28 w-28 overflow-hidden rounded-full border border-line bg-tint md:h-36 md:w-36">
              <Image
                src="/images/headshot.jpeg"
                alt={siteConfig.name}
                fill
                sizes="(max-width: 768px) 112px, 144px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section
        id="work"
        className="mx-auto w-full max-w-[var(--layout-max-width)] border-t border-line px-4 py-14 sm:px-6 md:py-20 lg:px-8"
      >
        <div className="mb-14 flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
            Selected Work
          </h2>
          <Link
            href="/work"
            className="text-sm font-medium text-ink-muted transition hover:text-brand"
          >
            All projects →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <TiltCard
              key={project.slug}
              className="group rounded-card border border-line bg-card p-8 transition-colors hover:border-brand"
            >
              <Link
                href={`/work/${project.slug}`}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between text-xs font-medium text-ink-muted">
                    <span>0{idx + 1}</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-line pt-5 text-xs font-medium text-ink-muted">
                  <span>{project.stack.slice(0, 3).join(" · ")}</span>
                  <ArrowUpRight className="h-4 w-4 text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 3D ARCHITECTURE */}
      <section className="mx-auto w-full max-w-[var(--layout-max-width)] border-t border-line px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <PipelineTopology3D />
      </section>

      {/* TECH STACK */}
      <section className="mx-auto w-full max-w-[var(--layout-max-width)] border-t border-line px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <h2 className="mb-12 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
          Tech Stack
        </h2>

        <div className="divide-y divide-line border-y border-line  ">
          {stackGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline"
            >
              <h3 className="text-sm font-medium text-ink md:col-span-4">
                {group.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted md:col-span-8">
                {group.items.join("  ·  ")}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
