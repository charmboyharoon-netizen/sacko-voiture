import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import InquiryProvider from "@/components/InquiryProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Sacko Voiture — Véhicules d'occasion importés à Conakry",
    template: "%s | Sacko Voiture",
  },
  description: siteConfig.description,
  keywords: [
    "voiture d'occasion Conakry",
    "véhicules importés Guinée",
    "Sacko Voiture",
    "Toyota occasion Guinée",
    "Hyundai Kia occasion Conakry",
    "acheter voiture Guinée",
  ],
  openGraph: {
    type: "website",
    locale: "fr_GN",
    siteName: siteConfig.name,
    title: "Sacko Voiture — Votre prochaine voiture vous attend",
    description: siteConfig.description,
    images: [{ url: "/cars/hero.jpg", width: 1920, height: 1080, alt: "Sacko Voiture — véhicules d'occasion importés" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <InquiryProvider>
          <Navbar />
          <main id="contenu">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </InquiryProvider>
      </body>
    </html>
  );
}
