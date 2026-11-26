import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";

export function HomeCTA() {
  return (
    <div className="flex flex-col items-center gap-3 rounded border border-border bg-background-subtle py-10 text-center">
      <h2 className="text-xl font-bold text-foreground">Have a property to sell or rent?</h2>
      <p className="max-w-md text-sm text-foreground-muted">
        List it in minutes and reach buyers browsing the platform.
      </p>
      <Link href="/create-property" className={buttonVariants("primary", "md")}>
        List a property
      </Link>
    </div>
  );
}
