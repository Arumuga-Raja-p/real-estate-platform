import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { AuthNav } from "@/components/layout/AuthNav";
import { MAIN_NAV_LINKS } from "@/constants/nav";

export function Header() {
  return (
    <header className="relative border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-bold text-foreground">
          RealEstate
        </Link>

        <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-6">
          {MAIN_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <AuthNav />
        </div>

        <MobileNavbar links={MAIN_NAV_LINKS} />
      </Container>
    </header>
  );
}
