"use client";

import { useState } from "react";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function TrustBanner() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-center gap-1.5 px-4 py-3.5 text-sm font-medium text-foreground"
      >
        <span className="text-primary">
          <ChevronIcon open={open} />
        </span>
        <span>Why you can trust Internet Kenya</span>
      </button>

      {open ? (
        <div className="px-4 pb-4 pt-1 text-center text-sm leading-relaxed text-foreground/80">
          <p>
            Independent comparisons, verified provider details, and transparent
            pricing — so you can choose internet with confidence.
          </p>
        </div>
      ) : null}
    </div>
  );
}
