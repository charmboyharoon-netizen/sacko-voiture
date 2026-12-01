"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/Navbar";
import { TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { useInquiry } from "@/components/InquiryProvider";
import FuzzyText from "@/components/reactbits/FuzzyText";

export default function Footer() {
  const { openInquiry } = useInquiry();
  const { phone, email, address, placeholders } = siteConfig;

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              Sacko Voiture propose une sélection de véhicules d&apos;occasion importés de différentes marques et
              catégories à Conakry. Négociez, comparez et contactez-nous directement.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={whatsappUrl("Bonjour Sacko Voiture, j'aimerais avoir plus d'informations. Merci.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-zinc-300 transition hover:border-[#25d366] hover:text-[#25d366]"
              >
                <WhatsAppIcon width={20} height={20} />
              </a>
              <a
                href={siteConfig.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-zinc-300 transition hover:border-gold hover:text-gold-light"
              >
                <TikTokIcon width={20} height={20} />
              </a>
            </div>
          </div>

          <nav aria-label="Liens du pied de page">
            <h3 className="eyebrow">Navigation</h3>
            <ul className="mt-5 grid gap-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-zinc-300 transition hover:text-gold-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow">Contact</h3>
            <ul className="mt-5 grid gap-3.5 text-sm text-zinc-300">
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 shrink-0 text-gold" width={18} height={18} />
                <button
                  type="button"
                  onClick={() => openInquiry({ kind: "general" })}
                  className="cursor-pointer text-left transition hover:text-gold-light"
                >
                  WhatsApp : {siteConfig.whatsappNumber ? `+${siteConfig.whatsappNumber}` : placeholders.whatsapp}
                </button>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 shrink-0 text-gold" size={18} />
                {phone ? (
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition hover:text-gold-light">
                    {phone}
                  </a>
                ) : (
                  <span>Téléphone : {placeholders.phone}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 shrink-0 text-gold" size={18} />
                {email ? (
                  <a href={`mailto:${email}`} className="transition hover:text-gold-light">
                    {email}
                  </a>
                ) : (
                  <span>{placeholders.email}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-gold" size={18} />
                <span>{address || placeholders.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex justify-center overflow-hidden" aria-hidden={false}>
          <FuzzyText
            fontSize="clamp(2.2rem, 9.5vw, 8rem)"
            fontWeight={700}
            className="font-display"
            gradient={["#ecd391", "#c9a45c", "#9a7733"]}
            baseIntensity={0.1}
            hoverIntensity={0.45}
            fuzzRange={14}
            fps={30}
            transitionDuration={150}
          >
            SACKO VOITURE
          </FuzzyText>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-mist sm:flex-row">
          <p>© {new Date().getFullYear()} Sacko Voiture. Tous droits réservés.</p>
          <p className="max-w-xl text-center sm:text-right">
            Les véhicules, prix et photos affichés sont des exemples de démonstration, à remplacer par le stock réel.
          </p>
        </div>
      </div>
    </footer>
  );
}
