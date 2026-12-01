"use client";

import { BadgePercent, Compass, HeartHandshake, LayoutGrid, MessageCircle, Ship, Tags, Wallet } from "lucide-react";
import type { MouseEvent } from "react";
import { motion } from "motion/react";
import BlurText from "@/components/reactbits/BlurText";

const reasons = [
  { icon: LayoutGrid, title: "Une sélection variée de véhicules", text: "SUV, berlines, citadines, familiales, pick-up et modèles premium." },
  { icon: Tags, title: "Plusieurs marques et modèles", text: "Toyota, Hyundai, Kia, Chevrolet, Nissan, Honda, Mercedes-Benz, BMW…" },
  { icon: Ship, title: "Des véhicules importés", text: "Une offre de véhicules d'occasion venus de différents marchés." },
  { icon: Wallet, title: "Des prix adaptés à différents budgets", text: "Du véhicule économique au modèle haut de gamme." },
  { icon: HeartHandshake, title: "Un accompagnement personnalisé", text: "Nous vous guidons à chaque étape de votre recherche." },
  { icon: BadgePercent, title: "La possibilité de négocier", text: "Proposez votre offre directement sur le véhicule qui vous plaît." },
  { icon: MessageCircle, title: "Un contact direct avec le vendeur", text: "Échangez sans intermédiaire, par WhatsApp ou par téléphone." },
  { icon: Compass, title: "Une assistance pour choisir", text: "Besoin, budget, usage : nous vous aidons à trouver le bon véhicule." },
];

function spotlight(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function WhyChoose() {
  return (
    <section id="pourquoi" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <p className="eyebrow">Pourquoi nous choisir</p>
      <h2 className="mt-5 max-w-3xl">
        <BlurText text="Pourquoi choisir Sacko Voiture ?" delay={100} className="section-title" />
      </h2>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <motion.article
            key={r.title}
            onMouseMove={spotlight}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
            className="group relative overflow-hidden rounded-3xl border border-line bg-card p-6 transition-colors duration-300 hover:border-gold/40"
            style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: "radial-gradient(260px circle at var(--mx) var(--my), rgba(201,164,92,0.16), transparent 70%)" }}
            />
            <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold-light transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <r.icon size={22} />
            </span>
            <h3 className="relative mt-5 font-display text-xl font-semibold leading-snug">{r.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">{r.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
