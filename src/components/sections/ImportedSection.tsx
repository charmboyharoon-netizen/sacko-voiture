"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import ChromaGrid from "@/components/reactbits/ChromaGrid";
import type { ChromaItem } from "@/components/reactbits/ChromaGrid";
import Reveal from "@/components/Reveal";
import { getVehicle, vehicleLabel } from "@/data/vehicles";
import { formatGNF } from "@/lib/format";

const picks: { slug: string; color: string; angle: number }[] = [
  { slug: "toyota-rav4-2018", color: "#c9a45c", angle: 145 },
  { slug: "mercedes-benz-c300-2016", color: "#94a3b8", angle: 210 },
  { slug: "bmw-x5-2016", color: "#3b82f6", angle: 165 },
  { slug: "hyundai-tucson-2017", color: "#10b981", angle: 195 },
  { slug: "toyota-corolla-2016", color: "#ef4444", angle: 225 },
  { slug: "honda-cr-v-2017", color: "#8b5cf6", angle: 135 },
];

const items: ChromaItem[] = picks.flatMap(({ slug, color, angle }) => {
  const v = getVehicle(slug);
  if (!v) return [];
  return [
    {
      image: v.images[0],
      title: vehicleLabel(v),
      subtitle: `${v.category} · ${v.fuel} · ${v.transmission}`,
      handle: v.importCountry,
      location: formatGNF(v.price),
      borderColor: color,
      gradient: `linear-gradient(${angle}deg, ${color}, #000)`,
      url: `/vehicules/${v.slug}`,
    },
  ];
});

export default function ImportedSection() {
  return (
    <section id="importes" className="relative overflow-hidden border-y border-line bg-surface py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow">Importation</p>
        <h2 className="mt-5 max-w-3xl">
          <BlurText text="Des véhicules importés, un choix de qualité." delay={90} className="section-title" />
        </h2>
        <Reveal>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Découvrez notre sélection de véhicules d&apos;occasion provenant de différents marchés internationaux. Chez
            Sacko Voiture, nous vous accompagnons dans le choix du véhicule qui correspond à vos besoins et à votre
            budget.
          </p>
        </Reveal>

        <div className="mt-14">
          <ChromaGrid items={items} radius={320} columns={3} rows={2} damping={0.45} fadeOut={0.6} ease="power3.out" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <p className="max-w-xl text-xs text-zinc-500">
            Exemples de démonstration. Le pays d&apos;importation et les informations de chaque véhicule seront précisés
            par Sacko Voiture pour chaque annonce réelle.
          </p>
          <Link href="/#vehicules" className="btn btn-gold">
            Voir tout le catalogue <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
