"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AuthNav } from "@/components/layout/AuthNav";
import type { NavLink } from "@/types/nav";

export function MobileNavbar({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded text-navy hover:bg-background-subtle"
      >
        <Menu size={22} />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72">
          <SheetHeader>
            <SheetTitle className="text-navy">
              Real<span className="text-emerald">Estate</span>
            </SheetTitle>
          </SheetHeader>
          <AnimatePresence>
            {open && (
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4">
                {links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded px-3 py-2 text-sm font-medium text-foreground hover:bg-background-subtle"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  <AuthNav />
                </div>
              </nav>
            )}
          </AnimatePresence>
        </SheetContent>
      </Sheet>
    </div>
  );
}
