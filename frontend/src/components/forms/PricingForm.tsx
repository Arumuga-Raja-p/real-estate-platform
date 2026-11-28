import { useFormContext } from "react-hook-form";
import { IndianRupee } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { FormSection } from "@/components/forms/FormSection";
import type { PropertyFormInput } from "@/lib/validation/property";

export function PricingForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <FormSection icon={IndianRupee} title="Pricing">
      <FormField
        label="Price (₹)"
        type="number"
        min={1}
        step="1"
        placeholder="7500000"
        error={errors.price?.message}
        {...register("price")}
      />
    </FormSection>
  );
}
