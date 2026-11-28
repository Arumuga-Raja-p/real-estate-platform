import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Browse Properties", href: "/properties" },
  { label: "Post a Property", href: "/create-property" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-navy text-white">
      <Container className="flex flex-col gap-8 py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-lg font-bold">
              Real<span className="text-gold">Estate</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-white/70">
              Buy, rent, and sell property directly with owners. Zero brokerage, always.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 transition-all hover:translate-x-0.5 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-white/10 pt-6 text-sm text-white/60">
          &copy; <CopyrightYear /> RealEstate. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
