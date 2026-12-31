import Link from "next/link";
export default function Page() {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-6">
        <p className="label">Section</p>
        <h1 className="display mt-2 capitalize">blog</h1>
        <p className="body-lg mt-4 text-ink-muted">Content for blog is ready to be populated.</p>
        <Link href="/" className="mt-8 inline-flex text-sm font-semibold text-brand hover:text-brand-hover">← Back to home</Link>
      </div>
    </section>
  );
}
