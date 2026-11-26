import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/auth/FormField";
import type { PropertyFormInput } from "@/lib/validation/property";

export function PricingForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="mb-1 text-sm font-semibold text-foreground">Pricing</legend>

      <FormField
        label="Price (₹)"
        type="number"
        min={1}
        step="1"
        placeholder="7500000"
        error={errors.price?.message}
        {...register("price")}
      />
    </fieldset>
  );
}
