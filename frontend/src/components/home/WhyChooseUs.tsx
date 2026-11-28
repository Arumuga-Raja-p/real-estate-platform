import { ShieldCheck, IndianRupee, UserCheck, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";

const BENEFITS = [
  {
    icon: IndianRupee,
    title: "Zero brokerage",
    description: "List and browse without paying a single rupee in broker fees.",
  },
  {
    icon: UserCheck,
    title: "Verified owners",
    description: "Every listing comes straight from the property owner, not an agent.",
  },
  {
    icon: ShieldCheck,
    title: "Server-verified ownership",
    description: "Every edit or delete is checked against the real owner on our backend, not just the UI.",
  },
  {
    icon: Clock,
    title: "List in minutes",
    description: "Add details, upload photos, and publish your property the same day.",
  },
];

export function WhyChooseUs() {
  return (
    <Reveal>
      <div className="flex flex-col gap-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Why choose us</h2>
          <p className="mt-1 text-sm text-foreground-muted">No brokers. No hidden fees. Just owners and buyers.</p>
        </div>
        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald/40 hover:shadow-md"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                <p className="text-sm text-foreground-muted">{benefit.description}</p>
              </div>
            );
          })}
        </StaggerGroup>
      </div>
    </Reveal>
  );
}
