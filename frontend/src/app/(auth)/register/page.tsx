import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <AuthLayout title="Create your account" subtitle="List properties and track inquiries">
      <RegisterForm />
    </AuthLayout>
  );
}
