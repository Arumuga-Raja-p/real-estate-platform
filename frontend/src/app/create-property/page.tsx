"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PropertyForm } from "@/components/forms/PropertyForm";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { createProperty } from "@/services/propertyService";
import { ApiError } from "@/lib/apiClient";
import type { PropertyFormValues } from "@/lib/validation/property";
import type { UploadedImage } from "@/types/upload";

export default function CreatePropertyPage() {
  const { user, isLoading, accessToken } = useRequireAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<UploadedImage[]>([]);

  if (isLoading || !user) {
    return <Container className="py-16 text-sm text-foreground-muted">Loading...</Container>;
  }

  const handleSubmit = async (values: PropertyFormValues) => {
    setError(null);
    try {
      const { property } = await createProperty(values, images, accessToken!);
      router.push(`/properties/${property.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    }
  };

  return (
    <Container className="max-w-3xl py-12">
      <h1 className="mb-8 text-2xl font-bold text-foreground">List a new property</h1>
      <PropertyForm
        submitLabel="Publish listing"
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        serverError={error}
        images={images}
        onAddImage={(img) => setImages((prev) => [...prev, img])}
        onRemoveImage={(publicId) =>
          setImages((prev) => prev.filter((img) => img.publicId !== publicId))
        }
        accessToken={accessToken!}
      />
    </Container>
  );
}
