import { useFormContext } from "react-hook-form";
import { FileText } from "lucide-react";
import { FormField } from "@/components/auth/FormField";
import { FormSection } from "@/components/forms/FormSection";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/legacy/Textarea";
import type { PropertyFormInput } from "@/lib/validation/property";

export function BasicDetailsForm() {
  const {
    register,
    formState: { errors },
  } = useFormContext<PropertyFormInput>();

  return (
    <FormSection icon={FileText} title="Basic details">
      <FormField
        label="Title"
        placeholder="e.g. Spacious 3BHK Villa in Adyar"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">Description</Label>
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
    </FormSection>
  );
}
