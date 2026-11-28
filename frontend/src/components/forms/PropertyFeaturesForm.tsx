import { useFormContext } from "react-hook-form";
import { Building2 } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { FormSection } from "@/components/forms/FormSection";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/legacy/Select";
import { FURNISHING_OPTIONS, PROPERTY_TYPE_OPTIONS } from "@/constants/property";
import type { PropertyFormInput } from "@/lib/validation/property";

export function PropertyFeaturesForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <FormSection icon={Building2} title="Features">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="propertyType">Property type</Label>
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
          <Label htmlFor="furnishingStatus">Furnishing</Label>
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
    </FormSection>
  );
}
