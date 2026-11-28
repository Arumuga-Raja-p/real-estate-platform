import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { HERO_IMAGES } from "@/lib/images";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Image src={HERO_IMAGES[1]} alt="" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/50 to-navy/30" />
        <div className="relative z-10 flex h-full flex-col justify-end p-12 text-white">
          <p className="text-3xl font-bold leading-snug">
            Buy, rent, and sell property
            <br />
            directly with owners.
          </p>
          <p className="mt-3 max-w-sm text-white/80">
            No brokers, no hidden fees — just a straight line between you and the person who owns the place.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-background-subtle px-4 py-12 sm:px-8">
        <Reveal className="w-full max-w-md">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <div className="mb-6 flex flex-col gap-1 text-center">
              <h1 className="text-2xl font-bold text-foreground">{title}</h1>
              {subtitle && <p className="text-sm text-foreground-muted">{subtitle}</p>}
            </div>
            {children}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
