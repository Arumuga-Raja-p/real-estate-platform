"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { motion } from "framer-motion";
import { HomeBackground } from "@/components/home/HomeBackground";
import { MorphingInfinity } from "@/components/ui/morphing-infinity";
import { PageLoader } from "@/components/ui/page-loader";
import { useAuth } from "@/hooks/useAuth";
import { ApiError } from "@/lib/apiClient";
import {
  loginFormSchema,
  registerFormSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from "@/lib/validation/auth";
import { cn } from "@/lib/utils";
import "./sliding-auth.css";

interface SlidingAuthExperienceProps {
  initialMode: "login" | "register";
}

function SocialPlatforms({ prefix }: { prefix: string }) {
  return (
    <>
      <p className="auth-social-text">{prefix}</p>
      <div className="auth-social-media">
        <button
          type="button"
          data-brand="facebook"
          className="auth-social-icon"
          aria-label="Continue with Facebook"
        >
          <span className="auth-social-tooltip">Facebook</span>
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
            <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.6v8h3.4Z" />
          </svg>
        </button>
        <button
          type="button"
          data-brand="x"
          className="auth-social-icon"
          aria-label="Continue with X"
        >
          <span className="auth-social-tooltip">X (Twitter)</span>
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
            <path d="M18.9 3H22l-6.8 7.8L23 21h-6.2l-4.9-6.4L6.3 21H3.2l7.2-8.3L1 3h6.4l4.4 5.8L18.9 3Zm-1.1 16.2h1.7L6.4 4.7H4.6l13.2 14.5Z" />
          </svg>
        </button>
        <button
          type="button"
          data-brand="google"
          className="auth-social-icon"
          aria-label="Continue with Google"
        >
          <span className="auth-social-tooltip">Google</span>
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
            <path d="M21.35 11.1h-9.17v2.92h5.47c-.24 1.41-1.64 4.13-5.47 4.13-3.29 0-5.98-2.72-5.98-6.08s2.69-6.08 5.98-6.08c1.87 0 3.13.8 3.85 1.49l2.62-2.52C16.98 3.39 14.8 2.4 12.18 2.4 6.99 2.4 2.8 6.59 2.8 11.78s4.19 9.38 9.38 9.38c5.41 0 9-3.8 9-9.16 0-.62-.07-1.09-.15-1.54Z" />
          </svg>
        </button>
        <button
          type="button"
          data-brand="linkedin"
          className="auth-social-icon"
          aria-label="Continue with LinkedIn"
        >
          <span className="auth-social-tooltip">LinkedIn</span>
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
            <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
          </svg>
        </button>
      </div>
    </>
  );
}

export function SlidingAuthExperience({ initialMode }: SlidingAuthExperienceProps) {
  const [signUpMode, setSignUpMode] = useState(initialMode === "register");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [loginShake, setLoginShake] = useState(0);
  const [registerShake, setRegisterShake] = useState(0);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const { login, register: registerUser } = useAuth();
  const router = useRouter();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
  });

  const switchMode = (toSignUp: boolean) => {
    setSignUpMode(toSignUp);
    window.history.replaceState(null, "", toSignUp ? "/register" : "/login");
  };

  const onLoginSubmit = async (values: LoginFormValues) => {
    setLoginError(null);
    try {
      await login(values);
      setIsRedirecting(true);
      router.push("/dashboard");
    } catch (err) {
      setLoginError(err instanceof ApiError ? err.message : "Something went wrong");
      setLoginShake((s) => s + 1);
    }
  };

  const onRegisterSubmit = async (values: RegisterFormValues) => {
    setRegisterError(null);
    try {
      await registerUser(values);
      setIsRedirecting(true);
      router.push("/dashboard");
    } catch (err) {
      setRegisterError(err instanceof ApiError ? err.message : "Something went wrong");
      setRegisterShake((s) => s + 1);
    }
  };

  if (isRedirecting) {
    return (
      <div className="relative isolate flex min-h-screen items-center justify-center">
        <HomeBackground />
        <PageLoader label="Opening your dashboard..." />
      </div>
    );
  }

  return (
    <div className="relative isolate">
      <HomeBackground />

      <div className={cn("auth-sliding-container", signUpMode && "sign-up-mode")}>
        <div className="auth-forms-container">
          <div className="auth-signin-signup">
            {/* Sign In Form */}
            <form
              onSubmit={loginForm.handleSubmit(onLoginSubmit)}
              noValidate
              className="auth-sliding-form sign-in-form"
            >
              <h1 className="auth-title">Sign in</h1>

              {loginError && (
                <motion.p
                  key={loginShake}
                  role="alert"
                  initial={{ x: 0 }}
                  animate={{ x: [0, -8, 8, -6, 6, 0] }}
                  transition={{ duration: 0.4 }}
                  className="mb-2 w-full max-w-[380px] rounded-xl bg-error/10 px-3.5 py-2 text-center text-xs font-medium text-error"
                >
                  {loginError}
                </motion.p>
              )}

              <div className="auth-input-wrap">
                <div
                  className="auth-input-field"
                  data-invalid={Boolean(loginForm.formState.errors.email)}
                >
                  <Mail className="auth-input-icon size-4.5" />
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="Email"
                    aria-label="Email"
                    {...loginForm.register("email")}
                  />
                </div>
                {loginForm.formState.errors.email?.message && (
                  <p role="alert" className="mt-1 pl-4 text-xs font-medium text-error">
                    {loginForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="auth-input-wrap">
                <div
                  className="auth-input-field"
                  data-invalid={Boolean(loginForm.formState.errors.password)}
                >
                  <Lock className="auth-input-icon size-4.5" />
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Password"
                    aria-label="Password"
                    {...loginForm.register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((v) => !v)}
                    aria-label={showLoginPassword ? "Hide password" : "Show password"}
                    className="text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {showLoginPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
                  </button>
                </div>
                {loginForm.formState.errors.password?.message && (
                  <p role="alert" className="mt-1 pl-4 text-xs font-medium text-error">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loginForm.formState.isSubmitting}
                className="auth-btn"
              >
                {loginForm.formState.isSubmitting && (
                  <MorphingInfinity className="size-5 text-white" strokeWidth={2.3} />
                )}
                {loginForm.formState.isSubmitting ? "Logging in..." : "Login"}
              </button>

              <SocialPlatforms prefix="or Sign in with social platforms" />
            </form>

            {/* Sign Up Form */}
            <form
              onSubmit={registerForm.handleSubmit(onRegisterSubmit)}
              noValidate
              className="auth-sliding-form sign-up-form"
            >
              <h1 className="auth-title">Sign up</h1>

              {registerError && (
                <motion.p
                  key={registerShake}
                  role="alert"
                  initial={{ x: 0 }}
                  animate={{ x: [0, -8, 8, -6, 6, 0] }}
                  transition={{ duration: 0.4 }}
                  className="mb-2 w-full max-w-[380px] rounded-xl bg-error/10 px-3.5 py-2 text-center text-xs font-medium text-error"
                >
                  {registerError}
                </motion.p>
              )}

              <div className="auth-input-wrap">
                <div
                  className="auth-input-field"
                  data-invalid={Boolean(registerForm.formState.errors.name)}
                >
                  <User className="auth-input-icon size-4.5" />
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    aria-label="Full name"
                    {...registerForm.register("name")}
                  />
                </div>
                {registerForm.formState.errors.name?.message && (
                  <p role="alert" className="mt-1 pl-4 text-xs font-medium text-error">
                    {registerForm.formState.errors.name.message}
                  </p>
                )}
              </div>

              <div className="auth-input-wrap">
                <div
                  className="auth-input-field"
                  data-invalid={Boolean(registerForm.formState.errors.email)}
                >
                  <Mail className="auth-input-icon size-4.5" />
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="Email"
                    aria-label="Email"
                    {...registerForm.register("email")}
                  />
                </div>
                {registerForm.formState.errors.email?.message && (
                  <p role="alert" className="mt-1 pl-4 text-xs font-medium text-error">
                    {registerForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="auth-input-wrap">
                <div
                  className="auth-input-field"
                  data-invalid={Boolean(registerForm.formState.errors.password)}
                >
                  <Lock className="auth-input-icon size-4.5" />
                  <input
                    type={showRegisterPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Password"
                    aria-label="Password"
                    {...registerForm.register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword((v) => !v)}
                    aria-label={showRegisterPassword ? "Hide password" : "Show password"}
                    className="text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {showRegisterPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
                  </button>
                </div>
                {registerForm.formState.errors.password?.message && (
                  <p role="alert" className="mt-1 pl-4 text-xs font-medium text-error">
                    {registerForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={registerForm.formState.isSubmitting}
                className="auth-btn"
              >
                {registerForm.formState.isSubmitting && (
                  <MorphingInfinity className="size-5 text-white" strokeWidth={2.3} />
                )}
                {registerForm.formState.isSubmitting ? "Signing up..." : "Sign up"}
              </button>

              <SocialPlatforms prefix="or Sign up with social platforms" />
            </form>
          </div>
        </div>

        {/* Sliding Panels Container */}
        <div className="auth-panels-container">
          <div className="auth-panel auth-left-panel">
            <div className="auth-panel-content">
              <h3>New here ?</h3>
              <p>
                List properties directly, connect with verified owners, and track every inquiry in one place.
              </p>
              <button
                type="button"
                id="sign-up-btn"
                onClick={() => switchMode(true)}
                className="auth-btn-transparent"
              >
                Sign up
              </button>
            </div>
            <Image
              src="/Gemini_Generated_Image_vh8nduvh8nduvh8n-removebg-preview.png"
              alt="Sign in illustration"
              width={520}
              height={480}
              priority
              className="auth-panel-image auth-panel-float drop-shadow-[0_20px_36px_rgba(0,0,0,0.28)]"
            />
          </div>

          <div className="auth-panel auth-right-panel">
            <div className="auth-panel-content">
              <h3>One of us ?</h3>
              <p>
                Welcome back! Sign in to manage your saved homes, listings, and scheduled property visits.
              </p>
              <button
                type="button"
                id="sign-in-btn"
                onClick={() => switchMode(false)}
                className="auth-btn-transparent"
              >
                Sign in
              </button>
            </div>
            <Image
              src="/Gemini_Generated_Image_dmnwecdmnwecdmnw-removebg-preview.png"
              alt="Sign up illustration"
              width={520}
              height={460}
              priority
              className="auth-panel-image auth-panel-float drop-shadow-[0_20px_36px_rgba(0,0,0,0.28)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
