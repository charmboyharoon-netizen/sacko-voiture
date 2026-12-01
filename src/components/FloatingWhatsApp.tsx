"use client";

import { WhatsAppIcon } from "@/components/Icons";
import { useInquiry } from "@/components/InquiryProvider";

export default function FloatingWhatsApp() {
  const { openInquiry } = useInquiry();
  return (
    <button
      type="button"
      onClick={() => openInquiry({ kind: "general" })}
      aria-label="Contacter Sacko Voiture sur WhatsApp"
      className="fixed bottom-5 right-5 z-[1400] grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-[#25d366] text-[#04210f] shadow-[0_14px_34px_-8px_rgba(37,211,102,0.7)] transition hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25d366]/40 [animation-duration:2.8s]" />
      <WhatsAppIcon width={28} height={28} />
    </button>
  );
}
