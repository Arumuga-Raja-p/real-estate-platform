import { useFormContext } from "react-hook-form";
import { MapPin } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { FormSection } from "@/components/forms/FormSection";
import type { PropertyFormInput } from "@/lib/validation/property";

export function LocationForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <FormSection icon={MapPin} title="Location">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="City" placeholder="Chennai" error={errors.city?.message} {...register("city")} />
        <FormField
          label="Locality"
          placeholder="Adyar"
          error={errors.locality?.message}
          {...register("locality")}
        />
      </div>

      <FormField
        label="Address"
        placeholder="House/flat number, street"
        error={errors.address?.message}
        {...register("address")}
      />
    </FormSection>
  );
}
