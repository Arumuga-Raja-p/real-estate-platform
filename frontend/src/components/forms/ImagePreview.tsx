import { X, Loader2 } from "lucide-react";

export function ImagePreview({
  url,
  onRemove,
  isUploading,
}: {
  url: string;
  onRemove: () => void;
  isUploading?: boolean;
}) {
  return (
    <div className="relative h-24 w-24 overflow-hidden rounded border border-border">
      {isUploading ? (
        <div className="flex h-full w-full items-center justify-center bg-background-subtle">
          <Loader2 size={20} className="animate-spin text-foreground-muted" />
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- previewing a freshly uploaded/remote Cloudinary URL
        <img src={url} alt="Property" className="h-full w-full object-cover" />
      )}
      {!isUploading && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove image"
          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
