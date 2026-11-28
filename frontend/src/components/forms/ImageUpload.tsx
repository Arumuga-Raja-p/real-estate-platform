"use client";

import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import { ImagePreview } from "@/components/forms/ImagePreview";
import { uploadImage } from "@/services/uploadService";
import { ApiError } from "@/lib/apiClient";
import type { UploadedImage } from "@/types/upload";

const MAX_IMAGES = 10;

interface PendingUpload {
  tempId: string;
  previewUrl: string;
}

export function ImageUpload({
  images,
  onAdd,
  onRemove,
  accessToken,
}: {
  images: UploadedImage[];
  onAdd: (image: UploadedImage) => void;
  onRemove: (publicId: string) => void;
  accessToken: string;
}) {
  const [pending, setPending] = useState<PendingUpload[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const totalCount = images.length + pending.length;

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);

    const remainingSlots = MAX_IMAGES - totalCount;
    const filesToUpload = Array.from(files).slice(0, Math.max(remainingSlots, 0));

    for (const file of filesToUpload) {
      const tempId = `${file.name}-${Date.now()}-${Math.random()}`;
      const previewUrl = URL.createObjectURL(file);
      setPending((prev) => [...prev, { tempId, previewUrl }]);

      try {
        const uploaded = await uploadImage(file, accessToken);
        onAdd(uploaded);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : "Upload failed");
      } finally {
        setPending((prev) => prev.filter((p) => p.tempId !== tempId));
        URL.revokeObjectURL(previewUrl);
      }
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {images.map((image) => (
          <ImagePreview
            key={image.publicId}
            url={image.url}
            onRemove={() => onRemove(image.publicId)}
          />
        ))}
        {pending.map((p) => (
          <ImagePreview key={p.tempId} url={p.previewUrl} onRemove={() => {}} isUploading />
        ))}

        {totalCount < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border text-foreground-muted transition-colors hover:border-emerald hover:text-emerald"
          >
            <ImagePlus size={20} />
            <span className="text-xs">Add photo</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {error && <p className="text-sm text-error">{error}</p>}
      <p className="text-xs text-foreground-muted">
        JPEG, PNG, or WebP - up to 5MB each, {MAX_IMAGES} photos max.
      </p>
    </div>
  );
}
