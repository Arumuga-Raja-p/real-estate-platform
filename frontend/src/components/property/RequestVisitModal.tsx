"use client";

import { useState, type FormEvent } from "react";
import { CalendarCheck, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createInquiry } from "@/services/inquiryService";
import { ApiError } from "@/lib/apiClient";

const TIME_SLOTS = ["9:00 AM – 11:00 AM", "11:00 AM – 1:00 PM", "2:00 PM – 4:00 PM", "4:00 PM – 6:00 PM"];

// There's no dedicated visit-scheduling endpoint on the backend (confirmed
// by a full repo grep) - this sends a real inquiry via the same
// POST /api/properties/:id/inquiries endpoint the inquiry form uses, with
// the requested date/slot composed into the message. It's still subject to
// the real rate-limit/duplicate/self-inquiry rules, since it IS an inquiry.
// See docs/DECISIONS.md for the full write-up.
export function RequestVisitModal({ propertyId, accessToken }: { propertyId: string; accessToken: string }) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError("Pick a date for the visit.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const message = `Requesting a visit on ${date}, ${slot}.${note ? ` ${note}` : ""}`;
      await createInquiry(propertyId, message, accessToken);
      setSent(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" className="h-12 w-full text-base font-semibold">
            <CalendarCheck className="size-4" />
            Request a visit
          </Button>
        }
      />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Request a visit</DialogTitle>
          <DialogDescription>
            This sends the owner an inquiry with your preferred date and time slot - there&apos;s no
            separate scheduling system yet, so it follows the same one-inquiry-per-property rule.
          </DialogDescription>
        </DialogHeader>

        {sent ? (
          <p className="rounded-lg bg-success/10 px-3 py-2 text-sm text-success">
            Your visit request has been sent to the owner.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="visit-date">Date</Label>
              <Input
                id="visit-date"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-11"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="visit-slot">Time slot</Label>
              <select
                id="visit-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20"
              >
                {TIME_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="visit-note">Note (optional)</Label>
              <Input
                id="visit-note"
                placeholder="Anything the owner should know..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="h-11"
              />
            </div>

            {error && <p className="text-sm text-error">{error}</p>}

            <Button type="submit" disabled={isSubmitting} className="bg-emerald text-white hover:bg-emerald-hover">
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              {isSubmitting ? "Sending..." : "Send request"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
