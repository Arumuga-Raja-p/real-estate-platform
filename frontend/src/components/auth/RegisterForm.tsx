"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, Mail, User } from "lucide-react";
import { motion } from "framer-motion";
import { FormField } from "@/components/auth/FormField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { ApiError } from "@/lib/apiClient";
import { registerFormSchema, type RegisterFormValues } from "@/lib/validation/auth";

export function RegisterForm() {
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [shake, setShake] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerFormSchema) });

  const onSubmit = async (values: RegisterFormValues) => {
    setFormError(null);
    try {
      await registerUser(values);
      router.push("/dashboard");
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : "Something went wrong");
      setShake((s) => s + 1);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {formError && (
        <motion.p
          key={shake}
          role="alert"
          initial={{ x: 0 }}
          animate={{ x: [0, -8, 8, -6, 6, 0] }}
          transition={{ duration: 0.4 }}
          className="rounded-lg bg-error/10 px-3 py-2 text-sm text-error"
        >
          {formError}
        </motion.p>
      )}

      <FormField
        label="Full name"
        placeholder="Aarav Sharma"
        autoComplete="name"
        icon={<User className="size-4" />}
        error={errors.name?.message}
        {...register("name")}
      />

      <FormField
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        icon={<Mail className="size-4" />}
        error={errors.email?.message}
        {...register("email")}
      />

      <PasswordInput
        label="Password"
        placeholder="Create a strong password"
        autoComplete="new-password"
        showStrength
        error={errors.password?.message}
        {...register("password")}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="group mt-1 h-11 rounded-xl bg-emerald text-white shadow-[0_10px_24px_-10px_rgba(15,118,110,0.6)] transition-all hover:bg-emerald-hover"
      >
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        <span>{isSubmitting ? "Creating account..." : "Create account"}</span>
        {!isSubmitting && (
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </Button>

      <p className="text-center text-sm text-foreground-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-emerald hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
