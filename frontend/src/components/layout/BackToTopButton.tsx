"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          className="group fixed bottom-6 right-5 z-40 flex size-12 items-center justify-center overflow-hidden rounded-full p-[2px] shadow-lg shadow-navy/30 sm:bottom-8 sm:right-8"
        >
          <span
            aria-hidden
            className="animate-nav-spin pointer-events-none absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_20%,#d6a85f_50%,#0f766e_75%,#ffffff_90%,transparent_100%)] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="relative z-10 flex size-full items-center justify-center rounded-full bg-navy text-white transition-colors group-hover:bg-navy-hover">
            <ArrowUp size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
