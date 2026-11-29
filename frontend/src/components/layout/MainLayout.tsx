import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { CreatePropertyModalProvider } from "@/components/property/CreatePropertyModal";
import { MAIN_NAV_LINKS } from "@/constants/nav";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <CreatePropertyModalProvider>
      <Header />
      <main className="flex-1 pt-20 pb-24 sm:pt-24 sm:pb-0">{children}</main>
      <Footer />
      <MobileNavbar links={MAIN_NAV_LINKS} />
    </CreatePropertyModalProvider>
  );
}
