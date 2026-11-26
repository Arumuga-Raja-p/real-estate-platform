import { ApiError } from "@/lib/apiClient";
import type { UploadedImage } from "@/types/upload";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Deliberately not going through apiFetch: that helper always sends JSON.
// A multipart upload needs a FormData body with NO Content-Type header set
// manually - the browser fills in the multipart boundary itself.
export async function uploadImage(file: File, accessToken: string): Promise<UploadedImage> {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_URL}/api/uploads/image`, {
    method: "POST",
    credentials: "include",
    headers: { Authorization: `Bearer ${accessToken}` },
    body: formData,
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, json?.message ?? "Image upload failed");
  }
  return json.data.image as UploadedImage;
}
