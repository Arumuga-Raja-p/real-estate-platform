import { z } from "zod";

// Mirrors backend/src/validators/auth.validator.ts - duplicated deliberately:
// this runs client-side for instant feedback, the backend schema is the real
// security boundary and re-validates everything regardless of what the client sends.
export const registerFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

export const loginFormSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
export type LoginFormValues = z.infer<typeof loginFormSchema>;
