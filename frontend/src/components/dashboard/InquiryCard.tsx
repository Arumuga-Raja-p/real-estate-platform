import Link from "next/link";

export function InquiryCard({
  propertyId,
  propertyTitle,
  message,
  createdAt,
  personLabel,
}: {
  propertyId: string;
  propertyTitle: string;
  message: string;
  createdAt: string;
  // Received inquiries show who sent it ("From: Buyer B"); sent inquiries
  // omit this since it's always "you" - no need to say so.
  personLabel?: string;
}) {
  return (
    <div className="rounded border border-border p-4">
      <div className="mb-1 flex items-center justify-between gap-2">
        <Link href={`/properties/${propertyId}`} className="font-medium text-foreground hover:underline">
          {propertyTitle}
        </Link>
        <span className="text-xs text-foreground-muted">
          {new Date(createdAt).toLocaleDateString()}
        </span>
      </div>
      {personLabel && <p className="mb-1 text-xs text-foreground-muted">{personLabel}</p>}
      <p className="text-sm text-foreground-muted">{message}</p>
    </div>
  );
}
