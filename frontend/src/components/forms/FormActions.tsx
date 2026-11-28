import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FormActions({
  submitLabel,
  isSubmitting,
  onCancel,
}: {
  submitLabel: string;
  isSubmitting: boolean;
  onCancel?: () => void;
}) {
  return (
    <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
      {onCancel && (
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      )}
      <Button type="submit" disabled={isSubmitting} className="bg-emerald text-white hover:bg-emerald-hover">
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </div>
  );
}
