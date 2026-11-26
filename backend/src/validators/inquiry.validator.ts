import { z } from "zod";

export const createInquirySchema = z.object({
  message: z.string().trim().min(10).max(1000),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
