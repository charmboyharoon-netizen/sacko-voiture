"use client";

import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import BlurText from "@/components/reactbits/BlurText";
import GradualBlur from "@/components/reactbits/GradualBlur";
import { TikTokIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";

const slots = [
  { title: "Nouveaux arrivages", image: "/cars/16646415.jpg" },
  { title: "Visite du parc", image: "/cars/29566909.jpg" },
  { title: "Présentation d'un véhicule", image: "/cars/10638649.jpg" },
  { title: "Livraison client", image: "/cars/12532746.jpg" },
  { title: "Offre de la semaine", image: "/cars/20475023.jpg" },
];

export default function TikTokSection() {
  const ids = siteConfig.tiktokVideoIds;

  return (
    <section id="tiktok" className="relative overflow-hidden border-y border-line bg-surface py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">
              <TikTokIcon width={16} height={16} /> TikTok
            </p>
            <h2 className="mt-5 max-w-2xl">
              <BlurText text="Retrouvez nos véhicules en vidéo." delay={90} className="section-title" />
            </h2>
            <Reveal>
              <p className="mt-5 max-w-xl text-zinc-400">
                Nouveaux arrivages, présentations de véhicules et coulisses du parc : suivez Sacko Voiture sur TikTok
                pour ne rien manquer.
              </p>
            </Reveal>
          </div>
          <a href={siteConfig.tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold self-start lg:self-auto">
            <TikTokIcon width={18} height={18} /> Voir sur TikTok <ExternalLink size={16} />
          </a>
        </div>

        <div className="relative mt-12">
          <div className="hide-scrollbar -mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
            {ids.length > 0
              ? ids.map((id) => (
                  <div key={id} className="aspect-[9/16] w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl border border-line bg-black sm:w-[280px]">
                    <iframe
                      src={`https://www.tiktok.com/embed/v2/${id}`}
                      title={`Vidéo TikTok ${id}`}
                      loading="lazy"
                      allow="encrypted-media; fullscreen"
                      className="h-full w-full border-0"
                    />
                  </div>
                ))
              : slots.map((s) => (
                  <a
                    key={s.title}
                    href={siteConfig.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.title} — voir sur TikTok`}
                    className="group relative aspect-[9/16] w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl border border-line sm:w-[280px]"
                  >
                    <Image src={s.image} alt="" fill sizes="280px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid h-16 w-16 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-gold/90 group-hover:text-black">
                        <Play size={26} fill="currentColor" />
                      </span>
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-5">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">Emplacement vidéo</span>
                      <span className="mt-1 block font-display text-lg font-semibold">{s.title}</span>
                    </span>
                  </a>
                ))}
          </div>
          <GradualBlur position="right" height="5rem" strength={1.6} divCount={5} curve="bezier" zIndex={5} className="hidden sm:block" />
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          Pour intégrer vos vidéos, ajoutez leurs identifiants TikTok dans <code className="text-gold">src/config/site.ts</code>{" "}
          (tiktokVideoIds) : elles apparaîtront ici automatiquement.
        </p>
      </div>
    </section>
  );
}
