import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { imageUpload } from "../middlewares/upload.middleware";
import { uploadImageHandler } from "../controllers/upload.controller";

const router = Router();

/**
 * @openapi
 * /api/uploads/image:
 *   post:
 *     tags: [Uploads]
 *     summary: Upload an image to Cloudinary
 *     description: Returns {url, publicId}. Attach the result to a property via POST /api/properties (on create) or POST /api/properties/{id}/images (on edit) - this endpoint does not itself associate the image with anything.
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [image]
 *             properties:
 *               image: { type: string, format: binary, description: "JPEG, PNG, or WebP, max 5MB" }
 *     responses:
 *       201:
 *         description: Uploaded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string, example: success }
 *                 data:
 *                   type: object
 *                   properties:
 *                     image:
 *                       type: object
 *                       properties: { url: { type: string, format: uri }, publicId: { type: string } }
 *       400: { description: Missing file, wrong file type, or over the 5MB size limit }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 */
// Any authenticated user can upload - the resulting {url, publicId} only
// becomes meaningful once attached to a property via Module 5's
// POST /api/properties (on create) or POST /api/properties/:id/images
// (on edit), both of which already enforce ownership.
router.post("/image", authenticate, imageUpload.single("image"), uploadImageHandler);

export default router;
