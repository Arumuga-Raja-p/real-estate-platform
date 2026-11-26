import { Router } from "express";
import rateLimit from "express-rate-limit";
import { authenticate } from "../middlewares/auth.middleware";
import { validateBody, validateQuery } from "../middlewares/validate.middleware";
import {
  createPropertySchema,
  imageInputSchema,
  propertyQuerySchema,
  updatePropertySchema,
} from "../validators/property.validator";
import { createInquirySchema } from "../validators/inquiry.validator";
import {
  addPropertyImageHandler,
  createPropertyHandler,
  deletePropertyHandler,
  getPropertyHandler,
  getSimilarPropertiesHandler,
  listMyPropertiesHandler,
  listPropertiesHandler,
  removePropertyImageHandler,
  updatePropertyHandler,
} from "../controllers/property.controller";
import {
  createInquiryHandler,
  listPropertyInquiriesHandler,
} from "../controllers/inquiry.controller";

// Separate from auth's rate limiter: this guards against inquiry spam
// (one user hammering many different owners), not credential-guessing, so
// it's scoped to its own route rather than reused across concerns.
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { status: "error", message: "Too many inquiries sent, please try again later" },
});

const router = Router();

/**
 * @openapi
 * /api/properties/mine:
 *   get:
 *     tags: [Properties]
 *     summary: List the authenticated user's own properties (any status)
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Owner's properties
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string, example: success }
 *                 data:
 *                   type: object
 *                   properties:
 *                     properties: { type: array, items: { $ref: '#/components/schemas/Property' } }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 */
// Order matters: /mine must be registered before /:id, or Express would
// match "mine" as an :id param and try to look up a property called "mine".
router.get("/mine", authenticate, listMyPropertiesHandler);

/**
 * @openapi
 * /api/properties:
 *   get:
 *     tags: [Properties]
 *     summary: Search/list active properties (public)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: pageSize
 *         schema: { type: integer, default: 12, maximum: 50 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: Matches title, city, or locality
 *       - in: query
 *         name: city
 *         schema: { type: string }
 *       - in: query
 *         name: propertyType
 *         schema: { type: string, enum: [APARTMENT, VILLA, INDEPENDENT_HOUSE, PLOT, COMMERCIAL] }
 *       - in: query
 *         name: furnishingStatus
 *         schema: { type: string, enum: [UNFURNISHED, SEMI_FURNISHED, FULLY_FURNISHED] }
 *       - in: query
 *         name: minPrice
 *         schema: { type: number }
 *       - in: query
 *         name: maxPrice
 *         schema: { type: number }
 *       - in: query
 *         name: minBedrooms
 *         schema: { type: integer }
 *       - in: query
 *         name: sort
 *         schema: { type: string, enum: [newest, price_asc, price_desc], default: newest }
 *     responses:
 *       200:
 *         description: Paginated, filtered list of active properties
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string, example: success }
 *                 data:
 *                   type: object
 *                   properties:
 *                     items: { type: array, items: { $ref: '#/components/schemas/Property' } }
 *                     total: { type: integer }
 *                     page: { type: integer }
 *                     pageSize: { type: integer }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *   post:
 *     tags: [Properties]
 *     summary: Create a property listing
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description, city, locality, address, price, propertyType, bedrooms, bathrooms, area, furnishingStatus]
 *             properties:
 *               title: { type: string, minLength: 5, maxLength: 150 }
 *               description: { type: string, minLength: 20, maxLength: 5000 }
 *               city: { type: string }
 *               locality: { type: string }
 *               address: { type: string, minLength: 5 }
 *               price: { type: number, exclusiveMinimum: 0 }
 *               propertyType: { type: string, enum: [APARTMENT, VILLA, INDEPENDENT_HOUSE, PLOT, COMMERCIAL] }
 *               bedrooms: { type: integer, minimum: 0 }
 *               bathrooms: { type: integer, minimum: 0 }
 *               area: { type: integer, exclusiveMinimum: 0 }
 *               furnishingStatus: { type: string, enum: [UNFURNISHED, SEMI_FURNISHED, FULLY_FURNISHED] }
 *               images:
 *                 type: array
 *                 maxItems: 20
 *                 items:
 *                   type: object
 *                   required: [url, publicId]
 *                   properties:
 *                     url: { type: string, format: uri }
 *                     publicId: { type: string }
 *                     order: { type: integer, default: 0 }
 *     responses:
 *       201:
 *         description: Property created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties: { status: { type: string }, data: { type: object, properties: { property: { $ref: '#/components/schemas/Property' } } } }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 */
router.get("/", validateQuery(propertyQuerySchema), listPropertiesHandler);

/**
 * @openapi
 * /api/properties/{id}:
 *   get:
 *     tags: [Properties]
 *     summary: Get a single property by id (public)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Property found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties: { status: { type: string }, data: { type: object, properties: { property: { $ref: '#/components/schemas/Property' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   patch:
 *     tags: [Properties]
 *     summary: Update a property (owner only)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       description: All fields optional - partial update. Images are managed via the separate /images endpoints, not here.
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               city: { type: string }
 *               locality: { type: string }
 *               address: { type: string }
 *               price: { type: number }
 *               propertyType: { type: string, enum: [APARTMENT, VILLA, INDEPENDENT_HOUSE, PLOT, COMMERCIAL] }
 *               bedrooms: { type: integer }
 *               bathrooms: { type: integer }
 *               area: { type: integer }
 *               furnishingStatus: { type: string, enum: [UNFURNISHED, SEMI_FURNISHED, FULLY_FURNISHED] }
 *               status: { type: string, enum: [ACTIVE, SOLD, RENTED, INACTIVE] }
 *     responses:
 *       200:
 *         description: Updated property
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties: { status: { type: string }, data: { type: object, properties: { property: { $ref: '#/components/schemas/Property' } } } }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *   delete:
 *     tags: [Properties]
 *     summary: Delete a property (owner only)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted (images and inquiries cascade-delete automatically)
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get("/:id", getPropertyHandler);

/**
 * @openapi
 * /api/properties/{id}/similar:
 *   get:
 *     tags: [Properties]
 *     summary: Get similar properties (public)
 *     description: Tiered match - same city + type + price within 20% first; falls back to same city only if that yields fewer than 4 results.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Up to 4 similar properties
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string }
 *                 data: { type: object, properties: { properties: { type: array, items: { $ref: '#/components/schemas/Property' } } } }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get("/:id/similar", getSimilarPropertiesHandler);
router.post("/", authenticate, validateBody(createPropertySchema), createPropertyHandler);
router.patch("/:id", authenticate, validateBody(updatePropertySchema), updatePropertyHandler);
router.delete("/:id", authenticate, deletePropertyHandler);

/**
 * @openapi
 * /api/properties/{id}/images:
 *   post:
 *     tags: [Properties]
 *     summary: Attach an already-uploaded image to a property (owner only)
 *     description: Upload the file first via POST /api/uploads/image, then attach the returned {url, publicId} here.
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [url, publicId]
 *             properties:
 *               url: { type: string, format: uri }
 *               publicId: { type: string }
 *               order: { type: integer, default: 0 }
 *     responses:
 *       201:
 *         description: Image attached
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties: { status: { type: string }, data: { type: object, properties: { image: { $ref: '#/components/schemas/PropertyImage' } } } }
 *       400: { $ref: '#/components/responses/ValidationError' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.post(
  "/:id/images",
  authenticate,
  validateBody(imageInputSchema),
  addPropertyImageHandler
);

/**
 * @openapi
 * /api/properties/{id}/images/{imageId}:
 *   delete:
 *     tags: [Properties]
 *     summary: Remove an image from a property (owner only)
 *     description: Deletes both the database row and the underlying Cloudinary asset.
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: imageId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Image removed }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.delete("/:id/images/:imageId", authenticate, removePropertyImageHandler);

/**
 * @openapi
 * /api/properties/{id}/inquiries:
 *   post:
 *     tags: [Inquiries]
 *     summary: Send an inquiry to a property's owner
 *     description: Rate-limited to 10 per 15 minutes per IP. One inquiry per buyer per property (a second attempt returns 409).
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [message]
 *             properties:
 *               message: { type: string, minLength: 10, maxLength: 1000 }
 *     responses:
 *       201:
 *         description: Inquiry sent
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties: { status: { type: string }, data: { type: object, properties: { inquiry: { $ref: '#/components/schemas/Inquiry' } } } }
 *       400:
 *         description: Validation error, or trying to inquire on your own property
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { description: Already sent an inquiry for this property }
 *       429: { description: Too many inquiries sent from this IP }
 *   get:
 *     tags: [Inquiries]
 *     summary: List inquiries received on this property (owner only)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Inquiries for this property
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string }
 *                 data: { type: object, properties: { inquiries: { type: array, items: { $ref: '#/components/schemas/Inquiry' } } } }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.post(
  "/:id/inquiries",
  authenticate,
  inquiryLimiter,
  validateBody(createInquirySchema),
  createInquiryHandler
);
// Owner-only: ownership is checked inside the service (assertOwnership),
// same pattern as every other mutating/sensitive property endpoint.
router.get("/:id/inquiries", authenticate, listPropertyInquiriesHandler);

export default router;
