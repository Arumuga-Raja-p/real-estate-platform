"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { InquiryForm } from "@/components/property/InquiryForm";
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

  if (!user) {
    return (
      <p className="text-sm text-foreground-muted">
        <Link href="/login" className="text-primary hover:underline">
          Log in
        </Link>{" "}
        to contact the owner.
      </p>
    );
  }

  if (user.id === ownerId) {
    return <OwnerInquiriesList propertyId={propertyId} accessToken={accessToken!} />;
  }

  return <InquiryForm propertyId={propertyId} accessToken={accessToken!} />;
}
