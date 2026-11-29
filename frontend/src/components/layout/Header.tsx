import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { AuthNav } from "@/components/layout/AuthNav";
import { MAIN_NAV_LINKS } from "@/constants/nav";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:top-6 sm:px-4">
      <Container className="max-w-3xl px-0 sm:px-0 lg:px-0">
        <div className="flex h-12 items-center justify-between gap-2 rounded-full border border-border/60 bg-white/90 pl-3 pr-2 shadow-[0_8px_24px_rgba(23,43,77,0.1)] backdrop-blur-md sm:grid sm:h-16 sm:grid-cols-[1fr_auto_1fr] sm:gap-6 sm:pl-5 sm:pr-3.5">
          <Link href="/" className="flex items-center gap-2 justify-self-start font-bold text-navy">
            <Image src="/logo.png" alt="" width={40} height={36} className="h-7 w-auto sm:h-9" priority />
            <span className="text-sm sm:text-lg">
              Real<span className="text-emerald">Estate</span>
            </span>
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

          <div className="flex items-center justify-center justify-self-end gap-2 sm:gap-3">
            <AuthNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
