import { Request, Response } from "express";
import * as inquiryService from "../services/inquiry.service";
import { getParam } from "../utils/request";

export async function createInquiryHandler(req: Request, res: Response) {
  const inquiry = await inquiryService.createInquiry(
    req.user!.id,
    getParam(req, "id"),
    req.body.message
  );
  res.status(201).json({ status: "success", data: { inquiry } });
}

export async function listPropertyInquiriesHandler(req: Request, res: Response) {
  const inquiries = await inquiryService.listPropertyInquiries(req.user!.id, getParam(req, "id"));
  res.status(200).json({ status: "success", data: { inquiries } });
}

export async function listMyInquiriesHandler(req: Request, res: Response) {
  const inquiries = await inquiryService.listMyInquiries(req.user!.id);
  res.status(200).json({ status: "success", data: { inquiries } });
}

export async function listReceivedInquiriesHandler(req: Request, res: Response) {
  const inquiries = await inquiryService.listReceivedInquiries(req.user!.id);
  res.status(200).json({ status: "success", data: { inquiries } });
}
