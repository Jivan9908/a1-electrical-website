import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { site } from "@/config/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "A1 Electrical Inc. | Sacramento Electrician", template: "%s | A1 Electrical" },
  description: "Residential and commercial electrical services in Greater Sacramento. Family owned and operated since 2008.",
  openGraph: { type: "website", siteName: "A1 Electrical Inc.", locale: "en_US" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={geist.variable}><body><Header /><main>{children}</main><Footer /><MobileActionBar /></body></html>;
}
