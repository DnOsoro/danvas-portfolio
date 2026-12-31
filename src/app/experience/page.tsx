import Link from "next/link";
import { experience, educationAndCerts } from "@/data/portfolio";

export default function ExperiencePage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
        <p className="label">Experience</p>
        <h1 className="display mt-2">Work Experience</h1>

        <div className="mt-10 space-y-6">
          {experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className="rounded-card border border-line bg-card p-6 md:p-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-ink">{job.role}</h2>
                  <p className="text-sm font-medium text-brand">{job.company} · {job.location}</p>
                </div>
                <span className="font-mono text-xs text-ink-subtle">{job.period}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{job.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.tools.map((t) => (
                  <span key={t} className="rounded-full border border-line bg-canvas px-3 py-1 text-xs text-ink-muted">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <p className="label">Certifications & Education</p>
          <ul className="mt-5 space-y-2.5 text-sm text-ink-muted">
            {educationAndCerts.map((c) => (
              <li key={c.title}>
                <span className="font-semibold text-ink">{c.title}</span> — {c.issuer} ({c.year})
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <Link href="/" className="text-sm font-semibold text-brand hover:text-brand-hover">← Back to home</Link>
        </div>
      </div>
    </section>
  );
}
