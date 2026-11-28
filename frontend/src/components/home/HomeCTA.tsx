import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";

export function HomeCTA() {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-14 text-center shadow-lg sm:px-12">
        <div
          aria-hidden
          className="absolute -right-24 -top-24 size-64 rounded-full bg-emerald/20 blur-3xl"
        />
        <div aria-hidden className="absolute -bottom-24 -left-24 size-64 rounded-full bg-gold/20 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Have a property to sell or rent?</h2>
          <p className="max-w-md text-sm text-white/80">
            List it in minutes and reach buyers browsing the platform. Zero brokerage, always.
          </p>
          <Link
            href="/create-property"
            className={buttonVariants({
              size: "lg",
              className: "h-12 bg-gold px-8 font-semibold text-navy hover:bg-gold-hover",
            })}
          >
            Post Free
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
