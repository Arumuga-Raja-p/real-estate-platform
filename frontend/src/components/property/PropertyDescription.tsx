"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

const COLLAPSED_HEIGHT = 96;

export function PropertyDescription({ description }: { description: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <h2 className="mb-2 text-lg font-semibold text-foreground">About this property</h2>
      <div className="relative">
        <div
          className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
          style={{ maxHeight: expanded ? 2000 : COLLAPSED_HEIGHT }}
        >
          <p id="property-description-text" className="whitespace-pre-line leading-relaxed text-foreground-muted">
            {description}
          </p>
        </div>
        {!expanded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-background"
          />
        )}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls="property-description-text"
        className="mt-3 flex items-center gap-1 font-semibold text-foreground underline"
      >
        {expanded ? "Show less" : "Show more"}
        <ChevronRight size={16} className={expanded ? "rotate-90 transition-transform" : "transition-transform"} />
      </button>
    </div>
  );
}
