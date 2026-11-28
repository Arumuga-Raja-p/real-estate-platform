import { Search, MessageCircle, CalendarCheck, KeyRound } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";

const STEPS = [
  { icon: Search, title: "Search", description: "Filter by city, budget, type, and bedrooms to find the right fit." },
  {
    icon: MessageCircle,
    title: "Connect directly with the owner",
    description: "No broker in between - send an inquiry and talk to the owner yourself.",
  },
  {
    icon: CalendarCheck,
    title: "Request a visit",
    description: "Pick a date and time slot, and the owner gets notified straight away.",
  },
  { icon: KeyRound, title: "Move in", description: "Finalize the deal directly with the owner. Zero brokerage, always." },
];

export function HowItWorks() {
  return (
    <Reveal>
      <div className="flex flex-col gap-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">How it works</h2>
          <p className="mt-1 text-sm text-foreground-muted">From search to move-in, in four simple steps.</p>
        </div>
        <StaggerGroup className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative flex flex-col items-center gap-3 text-center">
                {i < STEPS.length - 1 && (
                  <div className="absolute left-1/2 top-7 hidden h-px w-full bg-border lg:block" />
                )}
                <div className="relative z-10 flex size-14 items-center justify-center rounded-full bg-navy text-white shadow-sm">
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-foreground-muted">{step.description}</p>
              </div>
            );
          })}
        </StaggerGroup>
      </div>
    </Reveal>
  );
}
