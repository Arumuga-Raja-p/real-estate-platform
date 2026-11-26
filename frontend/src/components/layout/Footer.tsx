import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background-subtle">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 text-sm text-foreground-muted sm:flex-row">
        <p>
          &copy; <CopyrightYear /> RealEstate. All rights reserved.
        </p>
        <nav aria-label="Footer navigation" className="flex gap-6">
          <Link href="/about" className="hover:text-foreground">
            About
          </Link>
          <Link href="/properties" className="hover:text-foreground">
            Browse Properties
          </Link>
        </nav>
      </Container>
    </footer>
  );
}
