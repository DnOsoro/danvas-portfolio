"use client";

import { useState, useRef, useEffect } from "react";
import { cvFormats } from "@/data/portfolio";

export function CvMenu({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        Download CV
        <svg
          viewBox="0 0 16 16"
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute bottom-full left-0 z-20 mb-2 w-full max-w-[calc(100vw-3rem)] rounded-card border border-line bg-card p-2 text-left shadow-[0_1px_2px_rgb(15_23_42/0.05),0_16px_40px_-20px_rgb(15_23_42/0.2)] sm:bottom-auto sm:top-full sm:mb-0 sm:mt-2 sm:w-80">
          {cvFormats.map((group) => (
            <div key={group.group}>
              <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {group.group}
              </p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      download
                      onClick={() => setOpen(false)}
                      className="flex min-h-10 items-center justify-between gap-3 rounded-md px-2.5 py-2 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-tint hover:text-brand"
                    >
                      <span>
                        {item.label}
                        {item.badge && (
                          <span className="ml-1.5 text-[11px] font-normal text-ink-subtle">
                            {item.badge}
                          </span>
                        )}
                      </span>
                      <span className="font-mono text-[11px] font-normal text-ink-subtle">
                        {item.ext}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
