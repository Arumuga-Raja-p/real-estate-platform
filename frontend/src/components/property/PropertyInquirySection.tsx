"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { InquiryForm } from "@/components/property/InquiryForm";
import { RequestVisitModal } from "@/components/property/RequestVisitModal";
import { OwnerInquiriesList } from "@/components/property/OwnerInquiriesList";

export function PropertyInquirySection({
  propertyId,
  ownerId,
}: {
  propertyId: string;
  ownerId: string;
}) {
  const { user, accessToken, isLoading } = useAuth();

  if (isLoading) return null;

  if (!user || !accessToken) {
    return (
      <p className="text-sm text-foreground-muted">
        <Link href="/login" className="font-medium text-emerald hover:underline">
          Log in
        </Link>{" "}
        to contact the owner.
      </p>
    );
  }

  if (user.id === ownerId) {
    return <OwnerInquiriesList propertyId={propertyId} accessToken={accessToken} />;
  }

  return (
    <div className="flex flex-col gap-3">
      <InquiryForm propertyId={propertyId} accessToken={accessToken} />
      <RequestVisitModal propertyId={propertyId} accessToken={accessToken} />
    </div>
  );
}
