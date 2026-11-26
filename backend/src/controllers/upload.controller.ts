import { Request, Response } from "express";
import { uploadImageBuffer } from "../services/upload.service";
import { BadRequestError } from "../utils/errors";

export async function uploadImageHandler(req: Request, res: Response) {
  if (!req.file) {
    throw new BadRequestError("No image file provided (field name must be 'image')");
  }

  const image = await uploadImageBuffer(req.file.buffer);
  res.status(201).json({ status: "success", data: { image } });
}
