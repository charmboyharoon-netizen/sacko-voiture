/**
 * Configuration du site Sacko Voiture.
 *
 * Les coordonnées réelles ne sont PAS inventées : renseignez-les via les variables
 * d'environnement (fichier .env) ou modifiez directement les valeurs ci-dessous.
 *
 *   NEXT_PUBLIC_WHATSAPP_NUMBER=224XXXXXXXXX   (format international, chiffres uniquement)
 *   NEXT_PUBLIC_PHONE=+224 XXX XX XX XX
 *   NEXT_PUBLIC_EMAIL=contact@exemple.com
 *   NEXT_PUBLIC_TIKTOK_URL=https://www.tiktok.com/@votrecompte
 *   NEXT_PUBLIC_ADDRESS=Adresse exacte du parc automobile
 *   NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
 */
export const siteConfig = {
  name: "Sacko Voiture",
  tagline: "Véhicules d'occasion importés à Conakry",
  description:
    "Sacko Voiture, vente de véhicules d'occasion importés à Conakry, Guinée : Toyota, Hyundai, Kia, Chevrolet, Nissan, Honda, Mercedes-Benz, BMW. Négociez le prix et contactez-nous directement sur WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  city: "Conakry, Guinée",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  phone: process.env.NEXT_PUBLIC_PHONE ?? "",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://www.tiktok.com/",
  /** Identifiants de vidéos TikTok à intégrer (ex. "7234567890123456789"). */
  tiktokVideoIds: [] as string[],
  placeholders: {
    whatsapp: "+224 XXX XX XX XX",
    phone: "+224 XXX XX XX XX",
    email: "contact@sackovoiture.com",
    address: "Adresse du parc automobile — Conakry",
  },
} as const;

export const navLinks = [
  { label: "Accueil", href: "/#accueil" },
  { label: "Nos véhicules", href: "/#vehicules" },
  { label: "Véhicules importés", href: "/#importes" },
  { label: "À propos", href: "/#a-propos" },
  { label: "Contact", href: "/#contact" },
] as const;
