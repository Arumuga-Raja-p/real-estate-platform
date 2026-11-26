import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/auth/FormField";
import type { PropertyFormInput } from "@/lib/validation/property";

export function LocationForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="mb-1 text-sm font-semibold text-foreground">Location</legend>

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
    </fieldset>
  );
}
