import { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { AppError } from "../utils/errors";

// Express 5 forwards rejected promises from async route handlers to this
// middleware automatically - no asyncHandler wrapper needed around controllers.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ status: "error", message: err.message });
    return;
  }

  if (err instanceof MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE" ? "Image must be smaller than 5MB" : err.message;
    res.status(400).json({ status: "error", message });
    return;
  }

  // Never leak internal error details (stack traces, DB errors, secrets) to the client.
  console.error(err);
  res.status(500).json({ status: "error", message: "Internal server error" });
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({ status: "error", message: `Route not found: ${req.method} ${req.path}` });
}
