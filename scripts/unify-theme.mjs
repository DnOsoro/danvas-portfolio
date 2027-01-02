import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

// 1. globals.css: single source of truth for #005353 teal, Quicksand, @theme inline, and --layout-max-width
const globalsCss = `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));

:root {
  --layout-max-width: 72rem;
  --radius-card: 1rem;

  --bg: #f8faf9;
  --surface: #ffffff;
  --surface-strong: #eef4f4;
  --ink: #0f1f1f;
  --muted: #4b5f5f;
  --subtle: #6d8080;
  --accent: #005353;
  --accent-hover: #003e3e;
  --on-accent: #ffffff;
  --tint: #e6f0f0;
  --border: rgba(0, 83, 83, 0.16);
  --border-strong: rgba(0, 83, 83, 0.32);
}

.dark,
[data-theme="dark"] {
  --bg: #081212;
  --surface: #0e1c1c;
  --surface-strong: #152828;
  --ink: #edf5f5;
  --muted: #93abab;
  --subtle: #6c8585;
  --accent: #38a3a3;
  --accent-hover: #52b8b8;
  --on-accent: #061010;
  --tint: rgba(56, 163, 163, 0.14);
  --border: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.24);
}

@theme inline {
  --color-canvas: var(--bg);
  --color-card: var(--surface);
  --color-card-strong: var(--surface-strong);
  --color-ink: var(--ink);
  --color-ink-muted: var(--muted);
  --color-ink-subtle: var(--subtle);
  --color-brand: var(--accent);
  --color-brand-hover: var(--accent-hover);
  --color-on-brand: var(--on-accent);
  --color-tint: var(--tint);
  --color-line: var(--border);
  --color-line-strong: var(--border-strong);
  --color-tint-border: var(--border-strong);
  --radius-card: var(--radius-card);
  --font-sans: var(--font-quicksand), system-ui, -apple-system, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--ink);
  font-family: var(--font-quicksand), system-ui, -apple-system, sans-serif;
}
`;

fs.writeFileSync(path.join(root, "src/app/globals.css"), globalsCss, "utf8");

// 2. page.tsx: unify container width, responsive gutters, vertical rhythm, and semantic tokens
const pagePath = path.join(root, "src/app/page.tsx");
if (fs.existsSync(pagePath)) {
  let page = fs.readFileSync(pagePath, "utf8");

  page = page
    .replaceAll("max-w-5xl px-6", "w-full max-w-[var(--layout-max-width)] px-4 sm:px-6 lg:px-8")
    .replaceAll("pt-24 pb-20 md:pt-32 md:pb-28", "pt-14 pb-16 md:pt-20 md:pb-24")
    .replaceAll("py-24", "py-14 md:py-20")
    .replaceAll("bg-[var(--bg)]", "bg-canvas")
    .replaceAll("bg-[var(--surface)]", "bg-card")
    .replaceAll("bg-[var(--accent-soft)]", "bg-tint")
    .replaceAll("bg-[var(--accent)]", "bg-brand")
    .replaceAll("hover:bg-[var(--accent-hover)]", "hover:bg-brand-hover")
    .replaceAll("border-[var(--border)]", "border-line")
    .replaceAll("hover:border-[var(--accent)]", "hover:border-brand")
    .replaceAll("text-[var(--muted)]", "text-ink-muted")
    .replaceAll("text-[var(--ink)]", "text-ink")
    .replaceAll("rounded-2xl", "rounded-card")
    .replace(
      /text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-900 dark:text-white dark:decoration-zinc-700 dark:hover:decoration-white/g,
      "text-ink underline decoration-line underline-offset-4 transition hover:decoration-brand hover:text-brand"
    )
    .replace(
      /(?:text-zinc-500|text-zinc-600)\s+transition\s+hover:text-zinc-900\s+dark:text-zinc-400\s+dark:hover:text-white/g,
      "text-ink-muted transition hover:text-brand"
    )
    .replace(/text-zinc-500\s+dark:text-zinc-400/g, "text-ink-muted")
    .replace(/text-zinc-600\s+dark:text-zinc-400/g, "text-ink-muted")
    .replace(/text-zinc-900\s+dark:text-white/g, "text-ink")
    .replace(/transition\s+hover:text-zinc-900\s+dark:hover:text-white/g, "transition hover:text-brand");

  fs.writeFileSync(pagePath, page, "utf8");
}

// 3. SpatialStack.tsx: align radius/tokens and drop backdrop-blur from 3D layers
const stackPath = path.join(root, "src/components/SpatialStack.tsx");
if (fs.existsSync(stackPath)) {
  let stack = fs.readFileSync(stackPath, "utf8");
  stack = stack
    .replaceAll("rounded-xl", "rounded-card")
    .replaceAll("border-[var(--border)]", "border-line")
    .replaceAll("bg-[var(--surface)]/95", "bg-card")
    .replaceAll("backdrop-blur", "");
  fs.writeFileSync(stackPath, stack, "utf8");
}

// 4. Header & Footer: step horizontal gutter to px-4 sm:px-6 lg:px-8
for (const rel of ["src/components/Header.tsx", "src/components/Footer.tsx"]) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    const updated = fs
      .readFileSync(full, "utf8")
      .replaceAll("max-w-[var(--layout-max-width)] px-6", "max-w-[var(--layout-max-width)] px-4 sm:px-6 lg:px-8");
    fs.writeFileSync(full, updated, "utf8");
  }
}

console.log("Unified globals.css, page.tsx, SpatialStack.tsx, Header.tsx, and Footer.tsx.");
