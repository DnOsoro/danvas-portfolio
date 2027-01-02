import Link from "next/link";
import { siteConfig, navLinks } from "@/data/portfolio";
import { CopyrightYear } from "@/components/CopyrightYear";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex items-center" aria-hidden="true">
          <div className="h-px flex-1 bg-line" />
          <svg viewBox="0 0 120 20" className="mx-4 h-4 w-20 text-brand" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 10 H30 L40 10 L48 2 L58 18 L68 6 L76 10 H120" className="opacity-70" />
          </svg>
          <div className="h-px flex-1 bg-line" />
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-ink">{siteConfig.name}</h2>
            <p className="mt-2 max-w-md text-sm text-ink-muted">{siteConfig.bio}</p>
            <p className="mt-4 text-sm text-ink-subtle">
              © <CopyrightYear fallbackYear={siteConfig.copyrightYear} /> {siteConfig.name}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block rounded-sm py-1.5 transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="inline-block rounded-sm py-1.5 transition-colors hover:text-brand">
                  GitHub
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block rounded-sm py-1.5 transition-colors hover:text-brand">
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
