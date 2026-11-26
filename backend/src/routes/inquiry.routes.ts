import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import {
  listMyInquiriesHandler,
  listReceivedInquiriesHandler,
} from "../controllers/inquiry.controller";

const router = Router();

/**
 * @openapi
 * /api/inquiries/mine:
 *   get:
 *     tags: [Inquiries]
 *     summary: List inquiries the authenticated user has sent
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Inquiries sent by the caller, each with a preview of the property
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string }
 *                 data: { type: object, properties: { inquiries: { type: array, items: { $ref: '#/components/schemas/Inquiry' } } } }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 */
router.get("/mine", authenticate, listMyInquiriesHandler);

/**
 * @openapi
 * /api/inquiries/received:
 *   get:
 *     tags: [Inquiries]
 *     summary: List inquiries received across all of the authenticated user's properties
 *     description: Dashboard-level aggregation - unlike GET /api/properties/{id}/inquiries (scoped to one property), this spans the caller's entire portfolio.
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Inquiries received, each with the sender and a preview of the property
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string }
 *                 data: { type: object, properties: { inquiries: { type: array, items: { $ref: '#/components/schemas/Inquiry' } } } }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 */
router.get("/received", authenticate, listReceivedInquiriesHandler);

export default router;
