import express, { Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env";
import { prisma } from "./config/prisma";
import swaggerSpec from "./config/swagger";
import authRoutes from "./routes/auth.routes";
import propertyRoutes from "./routes/property.routes";
import uploadRoutes from "./routes/upload.routes";
import inquiryRoutes from "./routes/inquiry.routes";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";

const app = express();
app.set("trust proxy", 1);

app.use(cors({ origin: env.FRONTEND_URL.replace(/\/+$/, ""), credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/health/db", async (_req: Request, res: Response) => {
  try {
    const result = await prisma.$queryRaw<Array<{ now: Date }>>`SELECT NOW() as now`;
    res.json({ status: "ok", dbTime: result[0]?.now });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Database connection failed" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/inquiries", inquiryRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Raw JSON alongside the UI - lets anyone import the spec straight into
// Postman/Insomnia instead of hand-copying endpoints from the rendered page.
app.get("/api-docs.json", (_req: Request, res: Response) => {
  res.json(swaggerSpec);
});

// Must be registered after all routes - Express matches middleware/routes in
// registration order, so anything unmatched above falls through to this.
app.use(notFoundHandler);
// Error-handling middleware is identified by having 4 parameters; it must be
// the last app.use() call so errors thrown/rejected anywhere above reach it.
app.use(errorHandler);

export default app;
