import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/auth/FormField";
import { Select } from "@/components/ui/Select";
import { FURNISHING_OPTIONS, PROPERTY_TYPE_OPTIONS } from "@/constants/property";
import type { PropertyFormInput } from "@/lib/validation/property";

export function PropertyFeaturesForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="mb-1 text-sm font-semibold text-foreground">Features</legend>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="propertyType" className="text-sm font-medium text-foreground">
            Property type
          </label>
          <Select
            id="propertyType"
            options={PROPERTY_TYPE_OPTIONS}
            placeholder="Select type"
            error={Boolean(errors.propertyType)}
            defaultValue=""
            {...register("propertyType")}
          />
          {errors.propertyType && (
            <p className="text-sm text-error">{errors.propertyType.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="furnishingStatus" className="text-sm font-medium text-foreground">
            Furnishing
          </label>
          <Select
            id="furnishingStatus"
            options={FURNISHING_OPTIONS}
            placeholder="Select furnishing status"
            error={Boolean(errors.furnishingStatus)}
            defaultValue=""
            {...register("furnishingStatus")}
          />
          {errors.furnishingStatus && (
            <p className="text-sm text-error">{errors.furnishingStatus.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <FormField
          label="Bedrooms"
          type="number"
          min={0}
          error={errors.bedrooms?.message}
          {...register("bedrooms")}
        />
        <FormField
          label="Bathrooms"
          type="number"
          min={0}
          error={errors.bathrooms?.message}
          {...register("bathrooms")}
        />
        <FormField
          label="Area (sqft)"
          type="number"
          min={1}
          error={errors.area?.message}
          {...register("area")}
        />
      </div>
    </fieldset>
  );
}
