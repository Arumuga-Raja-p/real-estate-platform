import { Readable } from "stream";
import { cloudinary } from "../config/cloudinary";

const UPLOAD_FOLDER = "real-estate-platform/properties";

export interface UploadedImage {
  url: string;
  publicId: string;
}

// Cloudinary's upload_stream is callback-based; wrapped in a Promise so
// callers can just `await` it like the rest of this codebase's async code.
export function uploadImageBuffer(buffer: Buffer): Promise<UploadedImage> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: UPLOAD_FOLDER,
        // Automatic format/quality optimization on delivery (Section 20:
        // "image optimization") - Cloudinary serves WebP/AVIF to browsers
        // that support it and compresses without a visible quality loss,
        // without us having to generate multiple variants ourselves.
        fetch_format: "auto",
        quality: "auto",
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary upload failed"));
          return;
        }
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
}

export async function deleteImage(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId);
}
