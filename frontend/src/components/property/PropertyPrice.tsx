// Indian real estate convention (matches 99acres/NoBroker): prices are shown
// in Lakhs/Crores above a threshold, not as a long raw rupee figure.
function formatIndianPrice(value: number): string {
  if (value >= 1_00_00_000) return `₹${(value / 1_00_00_000).toFixed(2)} Cr`;
  if (value >= 1_00_000) return `₹${(value / 1_00_000).toFixed(2)} L`;
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    value
  );
}

export function PropertyPrice({ price, className }: { price: string; className?: string }) {
  const value = Number(price);
  return <span className={className}>{formatIndianPrice(value)}</span>;
}
