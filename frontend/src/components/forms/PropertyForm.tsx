"use client";

import { ImagePlus } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BasicDetailsForm } from "@/components/forms/BasicDetailsForm";
import { LocationForm } from "@/components/forms/LocationForm";
import { PricingForm } from "@/components/forms/PricingForm";
import { PropertyFeaturesForm } from "@/components/forms/PropertyFeaturesForm";
import { FormSection } from "@/components/forms/FormSection";
import { ImageUpload } from "@/components/forms/ImageUpload";
import { FormActions } from "@/components/forms/FormActions";
import {
  propertyFormSchema,
  type PropertyFormInput,
  type PropertyFormValues,
} from "@/lib/validation/property";
import type { UploadedImage } from "@/types/upload";

export function PropertyForm({
  defaultValues,
  onSubmit,
  submitLabel,
  onCancel,
  serverError,
  images,
  onAddImage,
  onRemoveImage,
  accessToken,
}: {
  defaultValues?: Partial<PropertyFormInput>;
  onSubmit: (values: PropertyFormValues) => Promise<void>;
  submitLabel: string;
  onCancel?: () => void;
  serverError?: string | null;
  images: UploadedImage[];
  onAddImage: (image: UploadedImage) => void;
  onRemoveImage: (publicId: string) => void;
  accessToken: string;
}) {
  const methods = useForm<PropertyFormInput, unknown, PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues,
  });

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-8"
      >
        {serverError && (
          <p role="alert" className="rounded-lg bg-error/10 px-3 py-2 text-sm text-error">
            {serverError}
          </p>
        )}
        <BasicDetailsForm />
        <LocationForm />
        <PricingForm />
        <PropertyFeaturesForm />

        <FormSection icon={ImagePlus} title="Photos">
          <ImageUpload
            images={images}
            onAdd={onAddImage}
            onRemove={onRemoveImage}
            accessToken={accessToken}
          />
        </FormSection>

        <FormActions
          submitLabel={submitLabel}
          isSubmitting={methods.formState.isSubmitting}
          onCancel={onCancel}
        />
      </form>
    </FormProvider>
  );
}
