"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogIn, LogOut, PlusCircle, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useCreatePropertyModal } from "@/components/property/CreatePropertyModal";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function AuthNav() {
  const { user, isLoading, logout } = useAuth();
  const { openModal } = useCreatePropertyModal();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  if (isLoading) {
    return <div className="h-8 w-8 sm:h-9 sm:w-20" aria-hidden />;
  }

  if (user) {
    return (
      <div className="flex items-center justify-center">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex size-8 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-emerald sm:size-9">
            <Avatar className="size-8 sm:size-9">
              <AvatarFallback className="bg-navy text-xs font-semibold text-white">
                {initials(user.name)}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <div className="px-2 py-1.5 text-sm font-medium text-foreground truncate">{user.name}</div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={openModal}
              className="flex items-center gap-2"
            >
              <PlusCircle className="size-4 text-emerald" />
              Post Free
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2"
            >
              <LayoutDashboard className="size-4" />
              Dashboard
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={async () => {
                await logout();
                router.push("/");
              }}
              className="flex items-center gap-2 text-error"
            >
              <LogOut className="size-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <>
      {/* Animated rotating gradient border Log in pill */}
      <Link
        href="/login"
        className="group relative hidden overflow-hidden rounded-full p-[1.5px] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald sm:inline-flex"
      >
        <span
          aria-hidden
          className="animate-nav-spin pointer-events-none absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_25%,#0f766e_50%,#d6a85f_75%,#173b65_90%,transparent_100%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="relative z-10 inline-flex h-8.5 items-center gap-1.5 rounded-full bg-white/95 px-4 text-xs font-semibold text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white">
          <LogIn size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          Log in
        </span>
      </Link>

      {/* 3D Tactile Gold Post Free button */}
      <button
        type="button"
        onClick={openModal}
        className="group relative inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-full border border-[#f5d89a]/80 bg-gradient-to-b from-[#f0ca86] via-gold to-[#c49241] px-3.5 text-xs font-bold text-navy shadow-[0_3px_0_#8f6523,0_6px_14px_rgba(23,59,101,0.2)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_0_#8f6523,0_10px_20px_rgba(214,168,95,0.38)] active:translate-y-[2px] active:shadow-[0_1px_0_#8f6523,0_2px_6px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 sm:h-9.5 sm:px-5 sm:text-sm sm:shadow-[0_4px_0_#8f6523,0_8px_18px_rgba(23,59,101,0.22)] sm:hover:shadow-[0_5px_0_#8f6523,0_12px_24px_rgba(214,168,95,0.42)] sm:active:translate-y-[3px]"
      >
        {!reduceMotion && (
          <motion.span
            aria-hidden
            animate={{ x: ["-150%", "250%"] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />
        )}
        <Sparkles size={13} className="relative z-10 hidden transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 sm:inline-block" />
        <span className="relative z-10 whitespace-nowrap">Post Free</span>
      </button>
    </>
  );
}
