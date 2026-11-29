"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Icons are CC0-licensed 3D renders (3dicons.co), recolored to the site
// palette and re-exported with the background stripped - see docs/UI_LIBRARIES.md.
const BENEFITS = [
  {
    image: "/icons/3d/rupee.png",
    title: "Zero brokerage",
    description: "List and browse without paying a single rupee in broker fees.",
    size: "wide" as const,
  },
  {
    image: "/icons/3d/tick.png",
    title: "Verified owners",
    description: "Every listing comes straight from the property owner, not an agent.",
    size: "square" as const,
  },
  {
    image: "/icons/3d/clock.png",
    title: "List in minutes",
    description: "Add details, upload photos, and publish your property the same day.",
    size: "square" as const,
  },
  {
    image: "/icons/3d/shield.png",
    title: "Server-verified ownership",
    description: "Every edit or delete is checked against the real owner on our backend, not just the UI.",
    size: "wide" as const,
  },
];

function BenefitCard({
  benefit,
  className,
}: {
  benefit: (typeof BENEFITS)[number];
  className?: string;
}) {
  const wide = benefit.size === "wide";
  return (
    <div
      className={cn(
        "group flex flex-col justify-end gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald/40 hover:shadow-md",
        wide ? "sm:col-span-2 sm:min-h-[200px]" : "sm:col-span-1 sm:min-h-[200px]",
        className
      )}
    >
      <Image
        src={benefit.image}
        alt=""
        width={wide ? 72 : 52}
        height={wide ? 72 : 52}
        className="drop-shadow-[0_10px_16px_rgba(23,43,77,0.18)] transition-transform group-hover:scale-105"
      />
      <div>
        <h3 className="font-semibold text-foreground">{benefit.title}</h3>
        <p className="mt-1 text-sm text-foreground-muted">{benefit.description}</p>
      </div>
    </div>
  );
}

export function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <Reveal>
      <div className="flex flex-col gap-8">
        <SectionHeading title="Why choose us" description="No brokers. No hidden fees. Just owners and buyers." align="center" />
        {reduceMotion ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {BENEFITS.map((benefit) => (
              <BenefitCard key={benefit.title} benefit={benefit} />
            ))}
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {BENEFITS.map((benefit) => {
              const wide = benefit.size === "wide";
              return (
                <motion.div key={benefit.title} variants={fadeUp} className={cn(wide ? "sm:col-span-2" : "sm:col-span-1")}>
                  <BenefitCard benefit={benefit} className="h-full" />
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </Reveal>
  );
}
