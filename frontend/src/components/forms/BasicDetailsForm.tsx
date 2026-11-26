import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/auth/FormField";
import { Textarea } from "@/components/ui/Textarea";
import type { PropertyFormInput } from "@/lib/validation/property";

export function BasicDetailsForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="mb-1 text-sm font-semibold text-foreground">Basic details</legend>

      <FormField
        label="Title"
        placeholder="e.g. Spacious 3BHK Villa in Adyar"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="text-sm font-medium text-foreground">
          Description
        </label>
        <Textarea
          id="description"
          placeholder="Describe the property, nearby landmarks, and what makes it stand out"
          error={Boolean(errors.description)}
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-error">{errors.description.message}</p>
        )}
      </div>
    </fieldset>
  );
}
