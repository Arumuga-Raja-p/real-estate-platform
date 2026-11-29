import type { Metadata } from "next";
import { SlidingAuthExperience } from "@/components/auth/SlidingAuthExperience";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return <SlidingAuthExperience initialMode="login" />;
}
