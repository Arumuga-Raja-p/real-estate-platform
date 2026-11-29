import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { AuthNav } from "@/components/layout/AuthNav";
import { MAIN_NAV_LINKS } from "@/constants/nav";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-6 sm:px-4">
      <Container className="max-w-3xl px-0 sm:px-0 lg:px-0">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full border border-border/60 bg-white/90 px-3 shadow-[0_8px_24px_rgba(23,43,77,0.1)] backdrop-blur-md sm:h-16 sm:gap-6 sm:px-5">
          <Link href="/" className="flex items-center gap-2 justify-self-start font-bold text-navy">
            <Image src="/logo.png" alt="" width={40} height={36} className="size-8 sm:size-10" priority />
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

          <div className="hidden justify-self-end sm:flex items-center gap-3">
            <AuthNav />
          </div>

          <div className="justify-self-end sm:hidden" />
        </div>
      </Container>
    </header>
  );
}
