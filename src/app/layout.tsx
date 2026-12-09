import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { buildLocalBusinessJsonLd, buildRootMetadata } from "@/lib/seo";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/analytics/GoogleTagManager";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsAppIconSprite } from "@/components/icons/WhatsAppIcon";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/WhatsAppFloatingButton";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = buildRootMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: siteConfig.themeColor,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.locale} className={inter.variable}>
      <body>
        <GoogleTagManagerNoScript />
        <WhatsAppIconSprite />
        <Header />
        {children}
        <Footer />
        <WhatsAppFloatingButton />
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <GoogleTagManager />
      </body>
    </html>
  );
}
