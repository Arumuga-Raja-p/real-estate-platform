import type { Metadata } from "next";
import { SlidingAuthExperience } from "@/components/auth/SlidingAuthExperience";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return <SlidingAuthExperience initialMode="register" />;
}
