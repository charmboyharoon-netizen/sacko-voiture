"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";
import BlurText from "@/components/reactbits/BlurText";
import FuzzyText from "@/components/reactbits/FuzzyText";
import Reveal from "@/components/Reveal";
import { TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { useInquiry } from "@/components/InquiryProvider";

export default function ContactSection() {
  const { openInquiry } = useInquiry();
  const { phone, address, placeholders } = siteConfig;
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const generic = whatsappUrl("Bonjour Sacko Voiture, j'aimerais avoir plus d'informations sur vos véhicules. Merci.");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Veuillez indiquer votre nom.");
    if (tel.replace(/\D/g, "").length < 8) return setError("Veuillez saisir un numéro de téléphone valide.");

    const text = buildWhatsAppMessage({ kind: "general", name, phone: tel, message });
    fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "general", name, phone: tel, message }),
      keepalive: true,
    }).catch(() => undefined);
    const url = whatsappUrl(text);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(50%_60%_at_50%_0%,rgba(201,164,92,0.16),transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p className="eyebrow justify-center">Contact</p>
          <h2 className="mx-auto mt-5 max-w-3xl">
            <BlurText
              text="Vous avez trouvé votre voiture ?"
              delay={100}
              className="section-title justify-center text-center"
            />
          </h2>
          <div className="mt-2 flex justify-center">
            <FuzzyText
              fontSize="clamp(2.4rem, 9vw, 6.5rem)"
              fontWeight={700}
              className="font-display"
              gradient={["#ecd391", "#c9a45c", "#9a7733"]}
              baseIntensity={0.1}
              hoverIntensity={0.5}
              fuzzRange={16}
              fps={30}
              transitionDuration={150}
              clickEffect
            >
              Parlons-en.
            </FuzzyText>
          </div>
          <Reveal>
            <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-400">
              Contactez Sacko Voiture pour plus d&apos;informations, négocier le prix ou organiser une visite.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={generic} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon width={18} height={18} /> Écrire sur WhatsApp
              </a>
              <button type="button" onClick={() => openInquiry({ kind: "visit" })} className="btn btn-ghost">
                Réserver une visite
              </button>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid gap-4">
            <InfoCard icon={<WhatsAppIcon width={22} height={22} />} title="WhatsApp">
              <p className="text-zinc-300">
                {siteConfig.whatsappNumber ? `+${siteConfig.whatsappNumber}` : placeholders.whatsapp}
                {!siteConfig.whatsappNumber && <span className="ml-2 text-xs text-zinc-500">(numéro à renseigner)</span>}
              </p>
              <a href={generic} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition hover:text-gold-light">
                Ouvrir la conversation <ExternalLink size={14} />
              </a>
            </InfoCard>

            <InfoCard icon={<Phone size={22} />} title="Téléphone">
              <p className="text-zinc-300">
                {phone || placeholders.phone}
                {!phone && <span className="ml-2 text-xs text-zinc-500">(numéro à renseigner)</span>}
              </p>
              {phone ? (
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition hover:text-gold-light">
                  Appeler maintenant
                </a>
              ) : (
                <button type="button" onClick={() => openInquiry({ kind: "contact" })} className="mt-2 cursor-pointer text-sm font-medium text-gold transition hover:text-gold-light">
                  Être rappelé : laissez votre numéro →
                </button>
              )}
            </InfoCard>

            <InfoCard icon={<TikTokIcon width={22} height={22} />} title="TikTok">
              <p className="text-zinc-300">Suivez nos véhicules en vidéo.</p>
              <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition hover:text-gold-light">
                Voir notre TikTok <ExternalLink size={14} />
              </a>
            </InfoCard>

            {/* Carte / localisation */}
            <div className="panel relative overflow-hidden p-0">
              <div
                className="relative grid h-52 place-items-center"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px), radial-gradient(circle at 50% 50%, rgba(201,164,92,0.18), transparent 60%)",
                  backgroundSize: "36px 36px, 36px 36px, 100% 100%",
                }}
              >
                <div className="text-center">
                  <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold text-black">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/50" />
                    <MapPin size={22} className="relative" />
                  </span>
                  <p className="mt-3 font-display text-lg font-semibold">{siteConfig.city}</p>
                  <p className="text-xs text-zinc-400">{address || placeholders.address}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 text-sm">
                <span className="text-zinc-400">Carte : emplacement exact à renseigner</span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || siteConfig.city)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-gold transition hover:text-gold-light"
                >
                  Google Maps <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="panel p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold">Envoyez-nous un message</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Votre message sera préparé en français et envoyé via WhatsApp à Sacko Voiture.
            </p>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-1.5 text-sm font-medium">
                Votre nom
                <input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ex. Aissatou Barry" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Téléphone
                <input className="field" value={tel} onChange={(e) => setTel(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="+224 6XX XX XX XX" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Message <span className="font-normal text-zinc-500">— facultatif</span>
                <textarea className="field min-h-32 resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Quel véhicule recherchez-vous ? Quel budget ?" />
              </label>
            </div>
            {error && (
              <p role="alert" className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {error}
              </p>
            )}
            {sent && (
              <p role="status" className="mt-4 rounded-lg border border-[#25d366]/30 bg-[#25d366]/10 px-3 py-2 text-sm text-[#7ff0a8]">
                Message prêt ! WhatsApp s&apos;est ouvert. Sinon,{" "}
                <a href={sent} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  cliquez ici
                </a>
                .
              </p>
            )}
            <button type="submit" className="btn btn-whatsapp mt-6 w-full">
              <WhatsAppIcon width={18} height={18} /> Envoyer sur WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="panel flex items-start gap-4 p-5 transition-colors hover:border-gold/40">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold-light">{icon}</span>
      <div>
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <div className="mt-1 text-sm">{children}</div>
      </div>
    </div>
  );
}
