"use client";

import { BadgePercent, CalendarCheck, FileText, MessageCircle } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { useInquiry } from "@/components/InquiryProvider";
import { WhatsAppIcon } from "@/components/Icons";
import { buildWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";
import { vehicleLabel } from "@/data/vehicles";

export default function VehicleActions({ vehicle }: { vehicle: Vehicle }) {
  const { openInquiry } = useInquiry();
  const quick = whatsappUrl(buildWhatsAppMessage({ kind: "contact", vehicle: vehicleLabel(vehicle) }));

  return (
    <div className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="btn btn-gold" onClick={() => openInquiry({ kind: "negotiate", vehicle })}>
          <BadgePercent size={18} /> Négocier le prix
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => openInquiry({ kind: "quote", vehicle })}>
          <FileText size={18} /> Demander un devis
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => openInquiry({ kind: "contact", vehicle })}>
          <MessageCircle size={18} /> Contacter le vendeur
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => openInquiry({ kind: "visit", vehicle })}>
          <CalendarCheck size={18} /> Réserver une visite
        </button>
      </div>
      <a href={quick} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
        <WhatsAppIcon width={18} height={18} /> Écrire directement sur WhatsApp
      </a>
    </div>
  );
}
