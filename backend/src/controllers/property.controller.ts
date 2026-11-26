import { Request, Response } from "express";
import * as propertyService from "../services/property.service";
import { deleteImage } from "../services/upload.service";
import { getParam } from "../utils/request";
import type { PropertyQuery } from "../validators/property.validator";

export async function createPropertyHandler(req: Request, res: Response) {
  const property = await propertyService.createProperty(req.user!.id, req.body);
  res.status(201).json({ status: "success", data: { property } });
}

export async function getPropertyHandler(req: Request, res: Response) {
  const property = await propertyService.getPropertyById(getParam(req, "id"));
  res.status(200).json({ status: "success", data: { property } });
}

export async function listPropertiesHandler(req: Request, res: Response) {
  const filters = req.validatedQuery as PropertyQuery;
  const result = await propertyService.listProperties(filters);
  res.status(200).json({ status: "success", data: result });
}

export async function getSimilarPropertiesHandler(req: Request, res: Response) {
  const properties = await propertyService.getSimilarProperties(getParam(req, "id"));
  res.status(200).json({ status: "success", data: { properties } });
}

export async function listMyPropertiesHandler(req: Request, res: Response) {
  const properties = await propertyService.listPropertiesByOwner(req.user!.id);
  res.status(200).json({ status: "success", data: { properties } });
}

export async function updatePropertyHandler(req: Request, res: Response) {
  const property = await propertyService.updateProperty(
    req.user!.id,
    getParam(req, "id"),
    req.body
  );
  res.status(200).json({ status: "success", data: { property } });
}

export async function deletePropertyHandler(req: Request, res: Response) {
  await propertyService.deleteProperty(req.user!.id, getParam(req, "id"));
  res.status(200).json({ status: "success", data: null });
}

export async function addPropertyImageHandler(req: Request, res: Response) {
  const image = await propertyService.addPropertyImage(
    req.user!.id,
    getParam(req, "id"),
    req.body
  );
  res.status(201).json({ status: "success", data: { image } });
}

export async function removePropertyImageHandler(req: Request, res: Response) {
  const image = await propertyService.removePropertyImage(
    req.user!.id,
    getParam(req, "id"),
    getParam(req, "imageId")
  );
  // Best-effort: the DB row is already gone (the source of truth for what
  // the app shows), so a Cloudinary-side failure here shouldn't fail the
  // request - it would just leave an orphaned asset to clean up later.
  await deleteImage(image.publicId).catch((err) => console.error("Cloudinary delete failed:", err));
  res.status(200).json({ status: "success", data: null });
}
