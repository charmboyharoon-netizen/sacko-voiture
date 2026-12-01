"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { CheckCircle2, X } from "lucide-react";
import { vehicles, vehicleLabel } from "@/data/vehicles";
import type { Vehicle } from "@/data/vehicles";
import { buildWhatsAppMessage, inquiryMeta, whatsappUrl } from "@/lib/whatsapp";
import type { InquiryKind } from "@/lib/whatsapp";
import { formatGNF } from "@/lib/format";
import { WhatsAppIcon } from "@/components/Icons";

interface OpenOptions {
  kind?: InquiryKind;
  vehicle?: Vehicle | null;
}

interface InquiryContextValue {
  openInquiry: (opts?: OpenOptions) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used within InquiryProvider");
  return ctx;
}

const OTHER = "__other";

export default function InquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<InquiryKind>("general");
  const [slug, setSlug] = useState<string>(OTHER);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [offer, setOffer] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const firstField = useRef<HTMLInputElement>(null);

  const openInquiry = useCallback((opts: OpenOptions = {}) => {
    const k = opts.kind ?? (opts.vehicle ? "contact" : "general");
    setKind(k);
    setSlug(opts.vehicle?.slug ?? OTHER);
    setMessage("");
    setOffer("");
    setSubmitted(null);
    setError(null);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstField.current?.focus(), 250);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, close]);

  const vehicle = useMemo(() => vehicles.find((v) => v.slug === slug), [slug]);
  const meta = inquiryMeta[kind];
  const showOffer = kind === "negotiate" || kind === "quote";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) return setError("Veuillez indiquer votre nom.");
    if (digits.length < 8) return setError("Veuillez saisir un numéro de téléphone valide.");

    const offerPrice = offer ? Number(offer.replace(/\D/g, "")) || null : null;
    const label = vehicle ? vehicleLabel(vehicle) : undefined;
    const text = buildWhatsAppMessage({
      kind,
      name,
      phone,
      vehicle: label,
      offerPrice,
      message,
    });
    const url = whatsappUrl(text);

    // Historique côté serveur (sans bloquer l'ouverture de WhatsApp).
    fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind,
        name,
        phone,
        vehicleSlug: vehicle?.slug ?? null,
        vehicleLabel: label ?? null,
        offerPrice,
        message,
      }),
      keepalive: true,
    }).catch(() => undefined);

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(url);
  };

  return (
    <InquiryContext.Provider value={{ openInquiry }}>
      <MotionConfig reducedMotion="user">
        {children}
        <AnimatePresence>
          {open && (
            <motion.div
              key="inquiry"
              className="fixed inset-0 z-[2000] flex items-end justify-center p-0 sm:items-center sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                aria-label="Fermer"
                className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm"
                onClick={close}
              />
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="inquiry-title"
                className="relative max-h-[94dvh] w-full overflow-y-auto rounded-t-3xl border border-line bg-surface p-6 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-8"
                initial={{ y: 40, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{ type: "spring", damping: 28, stiffness: 320 }}
              >
                <button
                  type="button"
                  onClick={close}
                  aria-label="Fermer la fenêtre"
                  className="absolute right-4 top-4 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-mist transition hover:border-gold hover:text-white"
                >
                  <X size={18} />
                </button>

                {submitted ? (
                  <div className="py-6 text-center">
                    <CheckCircle2 className="mx-auto text-[#25d366]" size={52} />
                    <h2 id="inquiry-title" className="mt-4 font-display text-2xl font-semibold">
                      Votre message est prêt
                    </h2>
                    <p className="mx-auto mt-2 max-w-sm text-sm text-mist">
                      WhatsApp s&apos;est ouvert avec votre message pré-rempli. Il ne vous reste qu&apos;à l&apos;envoyer à
                      Sacko Voiture. Si rien ne s&apos;est ouvert, utilisez le bouton ci-dessous.
                    </p>
                    <a href={submitted} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-6">
                      <WhatsAppIcon width={18} height={18} /> Ouvrir WhatsApp
                    </a>
                    <button type="button" onClick={close} className="btn btn-ghost mt-3 w-full sm:w-auto sm:ml-3">
                      Fermer
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <p className="eyebrow">Sacko Voiture</p>
                    <h2 id="inquiry-title" className="mt-3 pr-10 font-display text-2xl font-semibold sm:text-3xl">
                      {meta.title}
                    </h2>
                    <p className="mt-2 text-sm text-mist">{meta.subtitle}</p>

                    <div className="mt-6 grid gap-4">
                      <label className="grid gap-1.5 text-sm font-medium">
                        Votre nom
                        <input
                          ref={firstField}
                          className="field"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          autoComplete="name"
                          placeholder="Ex. Mamadou Diallo"
                          required
                        />
                      </label>
                      <label className="grid gap-1.5 text-sm font-medium">
                        Numéro de téléphone
                        <input
                          className="field"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+224 6XX XX XX XX"
                          required
                        />
                      </label>
                      <label className="grid gap-1.5 text-sm font-medium">
                        Véhicule concerné
                        <select className="field" value={slug} onChange={(e) => setSlug(e.target.value)}>
                          <option value={OTHER}>Pas encore choisi / autre véhicule</option>
                          {vehicles.map((v) => (
                            <option key={v.slug} value={v.slug}>
                              {vehicleLabel(v)} — {formatGNF(v.price)}
                            </option>
                          ))}
                        </select>
                      </label>
                      {showOffer && (
                        <label className="grid gap-1.5 text-sm font-medium">
                          {kind === "negotiate" ? "Votre offre (GNF)" : "Votre budget (GNF)"}{" "}
                          <span className="font-normal text-mist">— facultatif</span>
                          <input
                            className="field"
                            value={offer}
                            onChange={(e) => setOffer(e.target.value.replace(/[^\d\s]/g, ""))}
                            inputMode="numeric"
                            placeholder={vehicle ? `Prix affiché : ${formatGNF(vehicle.price)}` : "Ex. 120 000 000"}
                          />
                        </label>
                      )}
                      <label className="grid gap-1.5 text-sm font-medium">
                        Message <span className="font-normal text-mist">— facultatif</span>
                        <textarea
                          className="field min-h-24 resize-y"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={meta.defaultMessage(vehicle ? vehicleLabel(vehicle) : undefined)}
                        />
                      </label>
                    </div>

                    {error && (
                      <p role="alert" className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                        {error}
                      </p>
                    )}

                    <button type="submit" className="btn btn-whatsapp mt-6 w-full">
                      <WhatsAppIcon width={18} height={18} /> {meta.submit}
                    </button>
                    <p className="mt-3 text-center text-xs text-mist">
                      Un message en français sera préparé pour vous dans WhatsApp.
                    </p>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </InquiryContext.Provider>
  );
}
