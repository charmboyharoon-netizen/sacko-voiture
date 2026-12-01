"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ChevronDown, MessageCircle, Search } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import GradualBlur from "@/components/reactbits/GradualBlur";
import { brands } from "@/data/vehicles";

function findMyCar() {
  const section = document.getElementById("recherche");
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => document.getElementById("search-input")?.focus({ preventScroll: true }), 700);
}

export default function Hero() {
  return (
    <>
      <section id="accueil" className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <Image
          src="/cars/hero.jpg"
          alt="Voitures premium exposées dans un showroom moderne"
          fill
          priority
          sizes="100vw"
          className="kenburns -z-30 object-cover"
        />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,rgba(9,9,11,0.94)_8%,rgba(9,9,11,0.7)_48%,rgba(9,9,11,0.35)_100%)]" />
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_75%_20%,rgba(201,164,92,0.22),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-32 sm:px-8">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            Véhicules d&apos;occasion importés · Conakry
          </motion.p>

          <h1 className="mt-6 max-w-4xl">
            <BlurText
              text="Votre prochaine voiture vous attend."
              delay={140}
              animateBy="words"
              direction="top"
              className="font-display text-[clamp(2.6rem,7.4vw,6.2rem)] font-semibold leading-[1.02] tracking-tight text-white"
            />
          </h1>

          <motion.p
            className="mt-7 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Découvrez notre sélection de véhicules d&apos;occasion importés, soigneusement sélectionnés pour vous. Le
            véhicule idéal, au meilleur prix, chez Sacko Voiture.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <Link href="/#vehicules" className="btn btn-gold">
              Découvrir nos véhicules <ArrowRight size={18} />
            </Link>
            <Link href="/#contact" className="btn btn-ghost">
              <MessageCircle size={18} /> Contactez-nous
            </Link>
            <button type="button" onClick={findMyCar} className="btn btn-ghost">
              <Search size={18} /> Trouver ma voiture
            </button>
          </motion.div>

          <motion.ul
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            {["Marques variées", "Véhicules importés", "Prix négociables", "Contact direct WhatsApp"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <GradualBlur position="bottom" height="7rem" strength={2.4} divCount={6} curve="bezier" opacity={1} />

        <Link
          href="/#recherche"
          aria-label="Défiler vers la recherche"
          className="absolute bottom-6 left-1/2 z-[1001] hidden -translate-x-1/2 text-white/70 transition hover:text-gold-light sm:block"
        >
          <ChevronDown className="animate-bounce" size={28} />
        </Link>
      </section>

      {/* Bandeau des marques */}
      <div className="marquee relative overflow-hidden border-y border-line bg-surface py-5" aria-label="Marques disponibles">
        <div className="marquee-track">
          {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="mx-8 font-display text-xl font-medium uppercase tracking-[0.3em] text-zinc-500 transition-colors hover:text-gold-light sm:mx-12"
            >
              {b}
              <span className="ml-8 text-gold/60 sm:ml-12">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
