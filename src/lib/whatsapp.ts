import { siteConfig } from "@/config/site";
import { formatGNF } from "@/lib/format";

export type InquiryKind = "contact" | "negotiate" | "quote" | "visit" | "general";

export const inquiryMeta: Record<
  InquiryKind,
  { title: string; subtitle: string; submit: string; defaultMessage: (vehicle?: string) => string }
> = {
  negotiate: {
    title: "Négocier le prix",
    subtitle: "Proposez votre offre : Sacko Voiture vous répond directement sur WhatsApp.",
    submit: "Envoyer mon offre sur WhatsApp",
    defaultMessage: (v) =>
      v ? `J'aimerais discuter du prix de ${v}.` : "J'aimerais discuter du prix d'un véhicule.",
  },
  quote: {
    title: "Demander un devis",
    subtitle: "Recevez un devis personnalisé pour le véhicule qui vous intéresse.",
    submit: "Demander mon devis sur WhatsApp",
    defaultMessage: (v) => (v ? `Pouvez-vous m'établir un devis pour ${v} ?` : "Pouvez-vous m'établir un devis ?"),
  },
  contact: {
    title: "Contacter le vendeur",
    subtitle: "Posez vos questions, nous vous répondons directement.",
    submit: "Écrire sur WhatsApp",
    defaultMessage: (v) => (v ? `J'aimerais avoir plus d'informations sur ${v}.` : "J'aimerais avoir plus d'informations."),
  },
  visit: {
    title: "Réserver une visite",
    subtitle: "Choisissez votre créneau pour venir voir le véhicule.",
    submit: "Réserver ma visite sur WhatsApp",
    defaultMessage: (v) =>
      v ? `J'aimerais réserver une visite pour voir ${v}.` : "J'aimerais réserver une visite au parc automobile.",
  },
  general: {
    title: "Contactez Sacko Voiture",
    subtitle: "Dites-nous quel véhicule vous cherchez, nous vous accompagnons.",
    submit: "Envoyer sur WhatsApp",
    defaultMessage: () => "Je recherche un véhicule et j'aimerais être accompagné dans mon choix.",
  },
};

export interface WhatsAppPayload {
  kind: InquiryKind;
  name?: string;
  phone?: string;
  vehicle?: string;
  offerPrice?: number | null;
  message?: string;
}

/** Message WhatsApp rédigé naturellement en français. */
export function buildWhatsAppMessage(p: WhatsAppPayload): string {
  const lines: string[] = [];
  const v = p.vehicle?.trim();

  switch (p.kind) {
    case "negotiate":
      lines.push(
        v
          ? `Bonjour Sacko Voiture, je suis intéressé par votre ${v}. J'aimerais discuter du prix.`
          : "Bonjour Sacko Voiture, j'aimerais discuter du prix d'un de vos véhicules.",
      );
      if (p.offerPrice) lines.push(`Mon offre : ${formatGNF(p.offerPrice)}.`);
      break;
    case "quote":
      lines.push(
        v
          ? `Bonjour Sacko Voiture, je suis intéressé par votre ${v}. Pouvez-vous m'établir un devis ?`
          : "Bonjour Sacko Voiture, pouvez-vous m'établir un devis ?",
      );
      if (p.offerPrice) lines.push(`Mon budget : ${formatGNF(p.offerPrice)}.`);
      break;
    case "visit":
      lines.push(
        v
          ? `Bonjour Sacko Voiture, je suis intéressé par votre ${v}. J'aimerais réserver une visite pour le voir.`
          : "Bonjour Sacko Voiture, j'aimerais réserver une visite au parc automobile.",
      );
      break;
    case "contact":
      lines.push(
        v
          ? `Bonjour Sacko Voiture, je suis intéressé par votre ${v}. J'aimerais avoir plus d'informations et discuter du prix.`
          : "Bonjour Sacko Voiture, j'aimerais avoir plus d'informations sur vos véhicules.",
      );
      break;
    default:
      lines.push("Bonjour Sacko Voiture, je recherche un véhicule et j'aimerais être accompagné dans mon choix.");
  }

  if (p.message?.trim()) lines.push(`Message : ${p.message.trim()}`);
  if (p.name?.trim()) lines.push(`Je m'appelle ${p.name.trim()}.`);
  if (p.phone?.trim()) lines.push(`Mon numéro : ${p.phone.trim()}.`);
  lines.push("Merci.");
  return lines.join("\n");
}

/**
 * Lien WhatsApp. Si le numéro n'est pas encore configuré, wa.me?text=… permet
 * à l'utilisateur de choisir le contact (aucun numéro n'est inventé).
 */
export function whatsappUrl(text: string): string {
  const base = siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
