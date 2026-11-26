import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { MainLayout } from "@/components/layout/MainLayout";
import { AuthProvider } from "@/hooks/useAuth";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteName = "RealEstate";

export const metadata: Metadata = {
  // Lets every child page use a relative `openGraph.images` path and still
  // produce an absolute URL - required for OG/Twitter crawlers, which don't
  // resolve relative URLs the way a browser does.
  metadataBase: new URL(siteUrl),
  title: {
    default: "Real Estate Listing Platform",
    template: "%s | Real Estate Listing Platform",
  },
  description: "Find, list, and manage properties for sale and rent.",
  openGraph: {
    type: "website",
    siteName,
    title: "Real Estate Listing Platform",
    description: "Find, list, and manage properties for sale and rent.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Listing Platform",
    description: "Find, list, and manage properties for sale and rent.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <AuthProvider>
          <MainLayout>{children}</MainLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
