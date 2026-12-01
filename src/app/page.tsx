import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Inventory from "@/components/sections/Inventory";
import ImportedSection from "@/components/sections/ImportedSection";
import WhyChoose from "@/components/sections/WhyChoose";
import About from "@/components/sections/About";
import TikTokSection from "@/components/sections/TikTokSection";
import ContactSection from "@/components/sections/ContactSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Sacko Voiture — Voitures d'occasion importées à Conakry, Guinée",
  description:
    "Trouvez votre prochaine voiture chez Sacko Voiture à Conakry : SUV, berlines, compactes, pick-up et véhicules premium d'occasion importés. Filtrez, comparez et négociez sur WhatsApp.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  areaServed: "Conakry, Guinée",
  address: { "@type": "PostalAddress", addressLocality: "Conakry", addressCountry: "GN" },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Inventory />
      <ImportedSection />
      <WhyChoose />
      <About />
      <TikTokSection />
      <ContactSection />
    </>
  );
}
