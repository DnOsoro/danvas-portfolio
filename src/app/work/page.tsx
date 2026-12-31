import Link from "next/link";
import { projects } from "@/data/portfolio";

export default function WorkPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
        <p className="label">Projects</p>
        <h1 className="display mt-2">All Case Studies</h1>
        <p className="body-lg mt-3 max-w-2xl text-ink-muted">
          Data engineering architectures, lakehouse builds, RAG systems, and analytical platforms.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.slug} className="flex flex-col rounded-card border border-line bg-card p-6">
              <span className="w-fit rounded-full border border-tint-border bg-tint px-2.5 py-0.5 text-xs font-semibold text-brand">
                {p.status}
              </span>
              <h2 className="mt-3 text-lg font-semibold text-ink">
                <Link href={`/work/${p.slug}`} className="hover:text-brand">{p.title}</Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.summary}</p>
              <p className="mt-4 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs text-ink">
                {p.metrics}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
                <Link href={`/work/${p.slug}`} className="text-sm font-semibold text-brand hover:text-brand-hover">
                  Read case study →
                </Link>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand hover:text-brand-hover">
                    Live demo →
                  </a>
                )}
                {p.repoUrl && (
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-ink-muted hover:text-brand">
                    GitHub →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
