"use client";

import { useEffect, useState } from "react";
import { useInquiry } from "@/components/InquiryProvider";
import BlurText from "@/components/reactbits/BlurText";
import AccordionGallery from "@/components/reactbits/AccordionGallery";
import type { AccordionItem } from "@/components/reactbits/AccordionGallery";
import Reveal from "@/components/Reveal";

const items: AccordionItem[] = [
  { image: "/cars/16646416.jpg", label: "SUV", caption: "Confort et polyvalence pour la ville comme pour la route.", link: "/#vehicules" },
  { image: "/cars/13936547.jpg", label: "Berlines", caption: "Élégance, économie et fiabilité au quotidien.", link: "/#vehicules" },
  { image: "/cars/20475010.jpg", label: "Compactes", caption: "Maniables et économiques pour circuler à Conakry.", link: "/#vehicules" },
  { image: "/cars/12021856.jpg", label: "Pick-up", caption: "Robustesse et capacité de chargement.", link: "/#vehicules" },
  { image: "/cars/10638649.jpg", label: "Premium", caption: "Mercedes-Benz, BMW et modèles haut de gamme.", link: "/#vehicules" },
];

export default function About() {
  const { openInquiry } = useInquiry();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="a-propos" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow">À propos</p>
          <h2 className="mt-5">
            <BlurText text="Votre partenaire automobile." delay={110} className="section-title" />
          </h2>
        </div>
        <Reveal>
          <p className="text-lg leading-relaxed text-zinc-400">
            Sacko Voiture vous propose une sélection de véhicules d&apos;occasion de différentes marques et catégories.
            Que vous recherchiez une voiture familiale, une berline, un SUV ou un véhicule économique, découvrez nos
            offres et contactez-nous pour trouver votre prochain véhicule.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn btn-gold" onClick={() => openInquiry({ kind: "general" })}>
              Parler à Sacko Voiture
            </button>
          </div>
        </Reveal>
      </div>

      <div className="mt-14">
        <AccordionGallery
          items={items}
          defaultIndex={0}
          expandRatio={mobile ? 0.6 : 0.52}
          trigger={mobile ? "click" : "hover"}
          accentColor="#c9a45c"
          overlayColor="#09090b"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={mobile ? 0 : 6}
          stagger={0.08}
          height={mobile ? 560 : 480}
          gap={10}
          radius={20}
          orientation={mobile ? "vertical" : "horizontal"}
        />
      </div>
    </section>
  );
}
