"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function PropertyShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
    } catch {
      // Fallback to clipboard copy if user cancels or share is unsupported
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border/80 bg-card/90 px-3.5 py-2 text-sm font-semibold text-foreground shadow-xs transition-all hover:border-emerald/40 hover:bg-emerald/5 hover:text-emerald"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="inline-flex items-center gap-1.5 text-emerald"
          >
            <Check size={15} />
            <span>Link copied</span>
          </motion.span>
        ) : (
          <motion.span
            key="share"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="inline-flex items-center gap-1.5"
          >
            <Share2 size={15} />
            <span>Share</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
