"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/legacy/Textarea";
import { Button } from "@/components/ui/button";
import { createInquiry } from "@/services/inquiryService";
import { ApiError } from "@/lib/apiClient";

export function InquiryForm({
  propertyId,
  accessToken,
}: {
  propertyId: string;
  accessToken: string;
}) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await createInquiry(propertyId, message, accessToken);
      setSent(true);
    } catch (err) {
      // A 409 here means "you already inquired" (the unique constraint from
      // Module 3) - worth its own message since it's not really an error,
      // just a reason the form won't resubmit.
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (sent) {
    return (
      <p className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">
        Your inquiry has been sent to the owner.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Textarea
        aria-label="Message to owner"
        placeholder="Ask about availability, price negotiation, viewing times..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        minLength={10}
        maxLength={1000}
        required
      />
      {error && <p className="text-sm text-error">{error}</p>}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 bg-emerald text-base font-semibold text-white hover:bg-emerald-hover"
      >
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        {isSubmitting ? "Sending..." : "Contact owner"}
      </Button>
    </form>
  );
}
