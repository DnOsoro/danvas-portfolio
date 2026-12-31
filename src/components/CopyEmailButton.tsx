"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center rounded-full border border-line-strong bg-card px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
    >
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}
