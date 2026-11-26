"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { PropertyForm } from "@/components/forms/PropertyForm";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import {
  getProperty,
  updateProperty,
  addPropertyImage,
  removePropertyImage,
} from "@/services/propertyService";
import { ApiError } from "@/lib/apiClient";
import type { Property } from "@/types/property";
import type { PropertyFormValues } from "@/lib/validation/property";
import type { UploadedImage } from "@/types/upload";

// Edit, unlike create, operates on a property that already exists in the
// DB - so unlike the create flow (which batches images and sends them with
// the initial POST), each add/remove here is its own immediate API call
// against the already-built Module 5 image endpoints.
interface ManagedImage extends UploadedImage {
  id: string;
}

export function EditPropertyClient() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading, accessToken } = useRequireAuth();
  const router = useRouter();

  const [property, setProperty] = useState<Property | null>(null);
  const [images, setImages] = useState<ManagedImage[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getProperty(id)
      .then(({ property: p }) => {
        setProperty(p);
        setImages(p.images.map((img) => ({ id: img.id, url: img.url, publicId: img.publicId })));
      })
      .catch((err) => setLoadError(err instanceof ApiError ? err.message : "Failed to load property"));
  }, [id]);

  if (isLoading || !user) {
    return <Container className="py-16 text-sm text-foreground-muted">Loading...</Container>;
  }

  if (loadError) {
    return <Container className="py-16 text-sm text-error">{loadError}</Container>;
  }

  if (!property) {
    return <Container className="py-16 text-sm text-foreground-muted">Loading property...</Container>;
  }

  if (property.owner.id !== user.id) {
    return (
      <Container className="py-16 text-sm text-error">
        You do not own this property, so you can&apos;t edit it.
      </Container>
    );
  }

  const handleSubmit = async (values: PropertyFormValues) => {
    setSubmitError(null);
    try {
      await updateProperty(property.id, values, accessToken!);
      router.push(`/properties/${property.id}`);
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Something went wrong");
    }
  };

  const handleAddImage = async (image: UploadedImage) => {
    try {
      const { image: attached } = await addPropertyImage(property.id, image, accessToken!);
      setImages((prev) => [...prev, { ...image, id: attached.id }]);
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Failed to attach image");
    }
  };

  const handleRemoveImage = async (publicId: string) => {
    const target = images.find((img) => img.publicId === publicId);
    if (!target) return;
    try {
      await removePropertyImage(property.id, target.id, accessToken!);
      setImages((prev) => prev.filter((img) => img.publicId !== publicId));
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Failed to remove image");
    }
  };

  return (
    <Container className="max-w-3xl py-12">
      <h1 className="mb-8 text-2xl font-bold text-foreground">Edit property</h1>
      <PropertyForm
        submitLabel="Save changes"
        onCancel={() => router.back()}
        serverError={submitError}
        defaultValues={{
          title: property.title,
          description: property.description,
          city: property.city,
          locality: property.locality,
          address: property.address,
          price: Number(property.price),
          propertyType: property.propertyType,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          area: property.area,
          furnishingStatus: property.furnishingStatus,
        }}
        onSubmit={handleSubmit}
        images={images}
        onAddImage={handleAddImage}
        onRemoveImage={handleRemoveImage}
        accessToken={accessToken!}
      />
    </Container>
  );
}
