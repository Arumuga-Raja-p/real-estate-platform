import { apiFetch } from "@/lib/apiClient";
import type { Property, PropertyListResult } from "@/types/property";
import type { PropertyFormValues } from "@/lib/validation/property";
import type { UploadedImage } from "@/types/upload";
import type { PropertyFilters } from "@/types/search";

export function listProperties(filters: PropertyFilters = {}) {
  const query = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") query.set(key, String(value));
  });
  return apiFetch<PropertyListResult>(`/api/properties?${query.toString()}`);
}

export function getProperty(id: string) {
  return apiFetch<{ property: Property }>(`/api/properties/${id}`);
}

export function getSimilarProperties(id: string) {
  return apiFetch<{ properties: Property[] }>(`/api/properties/${id}/similar`);
}

export function listMyProperties(accessToken: string) {
  return apiFetch<{ properties: Property[] }>("/api/properties/mine", { accessToken });
}

export function createProperty(
  values: PropertyFormValues,
  images: UploadedImage[],
  accessToken: string
) {
  return apiFetch<{ property: Property }>("/api/properties", {
    method: "POST",
    body: { ...values, images: images.map((img, order) => ({ ...img, order })) },
    accessToken,
  });
}

export function addPropertyImage(
  propertyId: string,
  image: UploadedImage & { order?: number },
  accessToken: string
) {
  return apiFetch<{ image: Property["images"][number] }>(`/api/properties/${propertyId}/images`, {
    method: "POST",
    body: image,
    accessToken,
  });
}

export function removePropertyImage(propertyId: string, imageId: string, accessToken: string) {
  return apiFetch<null>(`/api/properties/${propertyId}/images/${imageId}`, {
    method: "DELETE",
    accessToken,
  });
}

export function updateProperty(
  id: string,
  values: Partial<PropertyFormValues>,
  accessToken: string
) {
  return apiFetch<{ property: Property }>(`/api/properties/${id}`, {
    method: "PATCH",
    body: values,
    accessToken,
  });
}

export function deleteProperty(id: string, accessToken: string) {
  return apiFetch<null>(`/api/properties/${id}`, { method: "DELETE", accessToken });
}
