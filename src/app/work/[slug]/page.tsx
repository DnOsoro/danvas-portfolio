import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
        <p className="label">{project.status}</p>
        <h1 className="display mt-2">{project.title}</h1>
        <p className="body-lg mt-4 max-w-2xl text-ink-muted">{project.summary}</p>

        <p className="mt-6 inline-block rounded-md border border-line bg-card px-3.5 py-2 font-mono text-xs text-ink">
          {project.metrics}
        </p>

        <div className="mt-10 max-w-2xl">
          <h2 className="text-lg font-semibold text-ink">Key Highlights</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="rounded-full border border-line bg-card px-3 py-1 text-xs text-ink-muted">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand hover:bg-brand-hover">
              Open live demo →
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-line-strong bg-card px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand">
              View on GitHub →
            </a>
          )}
          <Link href="/work" className="text-sm font-semibold text-brand hover:text-brand-hover">← All projects</Link>
          <Link href="/" className="text-sm font-semibold text-ink-muted hover:text-brand">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
