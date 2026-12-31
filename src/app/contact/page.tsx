import { siteConfig, cvFormats } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export default function ContactPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
        <div className="max-w-2xl">
          <p className="label">Contact</p>
          <h1 className="display mt-2">Open to full-time roles</h1>
          <p className="body-lg mt-4 text-ink-muted">
            I am looking for full-time and remote roles in data engineering, analytics engineering, BI reporting, and applied AI / RAG systems.
          </p>
          <div className="mt-5 rounded-card border border-tint-border bg-tint p-4 text-sm leading-relaxed text-ink-muted">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
              Available now
            </p>
            <p className="mt-1.5">
              Based in Nairobi (EAT / UTC+3), giving seamless overlap with UK/Europe afternoons and US East Coast mornings. Experienced working asynchronously with remote teams.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {/* Left column: Callout + Message Form */}
          <div className="space-y-6">
            <div className="rounded-card border border-line bg-card p-6 md:p-7">
              <h2 className="text-lg font-semibold text-ink">Book a 30-minute intro call</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Have a data pipeline, analytics workflow, or applied AI problem you want to discuss? Grab a time directly on my calendar.
              </p>
              <a
                href={`${siteConfig.email}?subject=30-minute%20intro%20call`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                <span>Book a call</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="rounded-card border border-line bg-card p-6 md:p-7">
              <h2 className="text-lg font-semibold text-ink">Send a message</h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Quickest way to reach me. Opens directly addressed to {siteConfig.emailDisplay}.
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Right column: Direct channels + CV downloads */}
          <div className="space-y-6">
            <div className="rounded-card border border-line bg-card p-6">
              <h2 className="text-base font-semibold text-ink">Email</h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Best for a first message: a short description of the role or problem and where the project stands.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.email}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
                >
                  <span>{siteConfig.emailDisplay}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <CopyEmailButton email={siteConfig.emailDisplay} />
              </div>
            </div>

            <div className="rounded-card border border-line bg-card p-6">
              <h2 className="text-base font-semibold text-ink">LinkedIn</h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Background, experience, and direct messaging.
              </p>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                <span>Connect on LinkedIn</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="rounded-card border border-line bg-card p-6">
              <h2 className="text-base font-semibold text-ink">GitHub</h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Source code, pipelines, and technical repositories.
              </p>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
              >
                <span>View GitHub Projects</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="rounded-card border border-line bg-card p-6">
              {cvFormats.map((group) => (
                <div key={group.group}>
                  <h2 className="text-base font-semibold text-ink">{group.group}</h2>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          download
                          className="flex items-center justify-between rounded-md border border-line bg-canvas px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                        >
                          <span>
                            {item.label}, {group.group}
                          </span>
                          <span className="font-mono text-xs text-ink-subtle">{item.ext}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
