import { Building2, CheckCircle2, Inbox, Send } from "lucide-react";
import { CountUp } from "@/components/motion/CountUp";

const STAT_ICONS = [Building2, CheckCircle2, Inbox, Send] as const;
const STAT_COLORS = ["text-navy bg-navy/10", "text-emerald bg-emerald/10", "text-gold bg-gold/15", "text-emerald bg-emerald/10"];

function StatTile({ label, value, index }: { label: string; value: number; index: number }) {
  const Icon = STAT_ICONS[index];
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
      <div className={`flex size-10 items-center justify-center rounded-lg ${STAT_COLORS[index]}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">
          <CountUp to={value} />
        </p>
        <p className="text-sm text-foreground-muted">{label}</p>
      </div>
    </div>
  );
}

export function DashboardStats({
  totalProperties,
  activeProperties,
  receivedCount,
  sentCount,
}: {
  totalProperties: number;
  activeProperties: number;
  receivedCount: number;
  sentCount: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <StatTile label="Total listings" value={totalProperties} index={0} />
      <StatTile label="Active listings" value={activeProperties} index={1} />
      <StatTile label="Inquiries received" value={receivedCount} index={2} />
      <StatTile label="Inquiries sent" value={sentCount} index={3} />
    </div>
  );
}
