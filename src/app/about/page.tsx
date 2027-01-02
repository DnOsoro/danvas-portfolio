import Link from "next/link";
import { aboutContent, detailedCompetencies, educationAndCerts } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
        <div className="max-w-3xl">
          <p className="label">{aboutContent.heading}</p>
          <h1 className="display mt-2">{aboutContent.name}</h1>
          <p className="mt-2 text-base font-semibold text-brand">{aboutContent.rolesLine}</p>
          <h2 className="h2 mt-6">{aboutContent.tagline}</h2>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-12">
          <p className="label">Core Competencies</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {detailedCompetencies.map((pillar) => (
              <article key={pillar.number} className="rounded-card border border-line bg-card p-6">
                <p className="font-mono text-xs font-semibold text-brand">{pillar.number}</p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.summary}</p>
                {pillar.items.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                    {pillar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-12">
          <p className="label">Education &amp; Certifications</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {educationAndCerts.map((item) => (
              <li key={item.title} className="rounded-card border border-line bg-card p-5">
                <p className="text-sm font-semibold text-ink">
                  {item.title} — {item.issuer}, {item.year}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 rounded-card border border-tint-border bg-tint p-7 md:p-9">
          <p className="label font-bold text-ink">{aboutContent.philosophy.heading}</p>
          <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-muted md:text-base">
            {aboutContent.philosophy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-1 font-semibold text-ink">{aboutContent.philosophy.goal}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-6">
          <Link href="/experience" className="text-sm font-semibold text-brand hover:text-brand-hover">
            View Experience →
          </Link>
          <Link href="/work" className="text-sm font-semibold text-brand hover:text-brand-hover">
            View Projects →
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-ink-muted hover:text-brand">
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
