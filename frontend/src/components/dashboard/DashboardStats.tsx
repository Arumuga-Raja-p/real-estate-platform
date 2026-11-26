function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded border border-border p-4">
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-foreground-muted">{label}</p>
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
      <StatTile label="Total listings" value={totalProperties} />
      <StatTile label="Active listings" value={activeProperties} />
      <StatTile label="Inquiries received" value={receivedCount} />
      <StatTile label="Inquiries sent" value={sentCount} />
    </div>
  );
}
