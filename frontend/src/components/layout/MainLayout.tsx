"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { CreatePropertyModalProvider } from "@/components/property/CreatePropertyModal";
import { MAIN_NAV_LINKS } from "@/constants/nav";

const AUTH_ROUTES = ["/login", "/register"];

function MainLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_ROUTES.some((route) => pathname?.startsWith(route));

  if (isAuthPage) {
    return (
      <CreatePropertyModalProvider>
        <main className="flex-1">{children}</main>
      </CreatePropertyModalProvider>
    );
  }

  return (
    <CreatePropertyModalProvider>
      <Header />
      <main className="flex-1 pt-20 pb-24 sm:pt-24 sm:pb-0">{children}</main>
      <Footer />
      <MobileNavbar links={MAIN_NAV_LINKS} />
    </CreatePropertyModalProvider>
  );
}

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <CreatePropertyModalProvider>
          <main className="flex-1 pt-20 pb-24 sm:pt-24 sm:pb-0">{children}</main>
        </CreatePropertyModalProvider>
      }
    >
      <MainLayoutContent>{children}</MainLayoutContent>
    </Suspense>
  );
}
