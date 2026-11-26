import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
import { BadRequestError } from "../utils/errors";

function formatIssues(issues: { path: PropertyKey[]; message: string }[]) {
  return issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join(", ");
}

// Validates req.body against a Zod schema and replaces it with the parsed
// (typed, stripped-of-unknown-keys) result, so controllers never touch raw input.
export function validateBody(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      throw new BadRequestError(formatIssues(result.error.issues));
    }
    req.body = result.data;
    next();
  };
}

// Same idea for query params (e.g. ?page=2&pageSize=12) - coerced from the
// always-string req.query into typed numbers by the schema itself.
export function validateQuery(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      throw new BadRequestError(formatIssues(result.error.issues));
    }
    req.validatedQuery = result.data as Record<string, unknown>;
    next();
  };
}
