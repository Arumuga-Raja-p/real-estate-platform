"use client";

import { useEffect, useState } from "react";
import { listPropertyInquiries } from "@/services/inquiryService";
import { ApiError } from "@/lib/apiClient";
import type { Inquiry } from "@/types/inquiry";

export function OwnerInquiriesList({
  propertyId,
  accessToken,
}: {
  propertyId: string;
  accessToken: string;
}) {
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!accessToken) return;
    listPropertyInquiries(propertyId, accessToken)
      .then(({ inquiries }) => setInquiries(inquiries))
      .catch((err) => setError(err instanceof ApiError ? err.message : "Failed to load inquiries"));
  }, [propertyId, accessToken]);

  if (error) return <p className="text-sm text-error">{error}</p>;
  if (inquiries === null) return <p className="text-sm text-foreground-muted">Loading inquiries...</p>;
  if (inquiries.length === 0) {
    return <p className="text-sm text-foreground-muted">No inquiries yet on this listing.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {inquiries.map((inquiry) => (
        <li key={inquiry.id} className="rounded border border-border p-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">{inquiry.sender.name}</span>
            <span className="text-xs text-foreground-muted">
              {new Date(inquiry.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-sm text-foreground-muted">{inquiry.message}</p>
        </li>
      ))}
    </ul>
  );
}
