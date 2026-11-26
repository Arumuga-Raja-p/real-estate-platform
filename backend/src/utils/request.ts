import { Request } from "express";

// Express 5's path-to-regexp supports repeated params (e.g. /:id+), so
// req.params values are typed string | string[] even for a plain /:id route.
// Every route in this app uses single, non-repeated params, so this cast is safe.
export function getParam(req: Request, name: string): string {
  return req.params[name] as string;
}
