import multer from "multer";
import { BadRequestError } from "../utils/errors";

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

// memoryStorage (not diskStorage): the file only needs to exist long enough
// to stream straight to Cloudinary - never touches this server's disk, so
// there's nothing to clean up and it works on read-only/ephemeral hosts (Render).
export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, callback) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      callback(new BadRequestError("Only JPEG, PNG, and WebP images are allowed"));
      return;
    }
    callback(null, true);
  },
});
