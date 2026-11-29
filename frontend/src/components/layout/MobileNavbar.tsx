"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Building2, Plus, LayoutDashboard, LogIn, Menu, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types/nav";
import type { LucideIcon } from "lucide-react";

function DockItem({
  href,
  icon: Icon,
  label,
  active,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors",
        active ? "text-white" : "text-white/60 hover:text-white/90"
      )}
    >
      <Icon size={20} />
      {label}
    </Link>
  );
}

function DockContent({ onMore, open }: { onMore: () => void; open: boolean }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { openModal } = useCreatePropertyModal();

  return (
    <div className="relative flex items-end justify-between rounded-full bg-navy px-1 pt-2 pb-1.5 shadow-[0_12px_28px_rgba(23,43,77,0.35)]">
      <DockItem href="/" icon={Home} label="Home" active={pathname === "/"} />
      <DockItem
        href="/properties"
        icon={Building2}
        label="Properties"
        active={pathname.startsWith("/properties")}
      />

      <div className="flex flex-1 justify-center">
        <button
          type="button"
          onClick={openModal}
          aria-label="Post a property"
          className="-mt-7 flex size-12 cursor-pointer items-center justify-center rounded-full bg-gold text-navy shadow-[0_6px_16px_rgba(214,168,95,0.5)] ring-4 ring-white/90 transition-transform active:scale-95"
        >
          <Plus size={22} strokeWidth={2.5} />
        </button>
      </div>

      {user ? (
        <DockItem
          href="/dashboard"
          icon={LayoutDashboard}
          label="Dashboard"
          active={pathname.startsWith("/dashboard")}
        />
      ) : (
        <DockItem href="/login" icon={LogIn} label="Log in" active={pathname === "/login"} />
      )}

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={onMore}
        className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-white/60 transition-colors hover:text-white/90"
      >
        <Menu size={20} />
        More
      </button>
    </div>
  );
}

// Static shell shown while the route-aware (usePathname) content streams in -
// same layout, just without "active" highlighting, so Next 16's prerenderer
// doesn't have to block the page shell on a dynamic hook.
function DockFallback({ onMore }: { onMore: () => void }) {
  return (
    <div className="relative flex items-end justify-between rounded-full bg-navy px-1 pt-2 pb-1.5 shadow-[0_12px_28px_rgba(23,43,77,0.35)]">
      <DockItem href="/" icon={Home} label="Home" active={false} />
      <DockItem href="/properties" icon={Building2} label="Properties" active={false} />
      <div className="flex flex-1 justify-center">
        <button
          type="button"
          aria-label="Post a property"
          className="-mt-7 flex size-12 items-center justify-center rounded-full bg-gold text-navy shadow-[0_6px_16px_rgba(214,168,95,0.5)] ring-4 ring-white/90"
        >
          <Plus size={22} strokeWidth={2.5} />
        </button>
      </div>
      <DockItem href="/login" icon={LogIn} label="Log in" active={false} />
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMore}
        className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-white/60 transition-colors hover:text-white/90"
      >
        <Menu size={20} />
        More
      </button>
    </div>
  );
}

// Floating rounded bottom dock for mobile, replacing the old hamburger
// button - matches the reference dock design, with a raised center action
// for the site's one real "create" flow (posting a property).
export function MobileNavbar({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <>
      <nav aria-label="Mobile navigation" className="fixed inset-x-3 bottom-3 z-40 sm:hidden">
        <Suspense fallback={<DockFallback onMore={() => setOpen(true)} />}>
          <DockContent open={open} onMore={() => setOpen(true)} />
        </Suspense>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72">
          <SheetHeader>
            <SheetTitle className="text-navy">
              Real<span className="text-emerald">Estate</span>
            </SheetTitle>
          </SheetHeader>
          <AnimatePresence>
            {open && (
              <nav aria-label="More navigation" className="flex flex-col gap-1 px-4">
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
                  {user && (
                    <button
                      type="button"
                      onClick={async () => {
                        await logout();
                        setOpen(false);
                        router.push("/");
                      }}
                      className="flex items-center gap-2 rounded px-3 py-2 text-left text-sm font-medium text-error hover:bg-background-subtle"
                    >
                      <LogOut className="size-4" />
                      Log out
                    </button>
                  )}
                </div>
              </nav>
            )}
          </AnimatePresence>
        </SheetContent>
      </Sheet>
    </>
  );
}
