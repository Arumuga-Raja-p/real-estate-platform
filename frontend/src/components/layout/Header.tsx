import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { AuthNav } from "@/components/layout/AuthNav";
import { MAIN_NAV_LINKS } from "@/constants/nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center sm:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="justify-self-start text-lg font-bold text-navy">
          Real<span className="text-emerald">Estate</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden justify-self-center sm:flex items-center gap-8">
          {MAIN_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-foreground-muted transition-colors hover:text-navy"
            >
              {link.label}
              <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-emerald transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden justify-self-end sm:flex items-center gap-3">
          <AuthNav />
        </div>

        <div className="justify-self-end sm:hidden">
          <MobileNavbar links={MAIN_NAV_LINKS} />
        </div>
      </Container>
    </header>
  );
}
