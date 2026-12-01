"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export default function VehicleGallery({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const n = images.length;

  const go = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") setFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    if (!full) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [full]);

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-card sm:aspect-[16/10]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Image
              src={images[index]}
              alt={`${title} — photo ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <button type="button" onClick={() => go(-1)} aria-label="Photo précédente" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-gold hover:text-black">
          <ChevronLeft size={22} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Photo suivante" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-gold hover:text-black">
          <ChevronRight size={22} />
        </button>
        <button type="button" onClick={() => setFull(true)} aria-label="Agrandir la photo" className="absolute bottom-3 right-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-gold hover:text-black">
          <Expand size={18} />
        </button>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium backdrop-blur-md">
          {index + 1} / {n}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-3">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Voir la photo ${i + 1}`}
            aria-current={i === index}
            className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 transition ${
              i === index ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={src} alt="" fill sizes="180px" className="object-cover" />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {full && (
          <motion.div
            className="fixed inset-0 z-[2100] grid place-items-center bg-black/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Galerie en plein écran"
          >
            <button type="button" onClick={() => setFull(false)} aria-label="Fermer" className="absolute right-4 top-4 z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-black">
              <X size={22} />
            </button>
            <button type="button" onClick={() => go(-1)} aria-label="Photo précédente" className="absolute left-3 z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-black">
              <ChevronLeft size={24} />
            </button>
            <div className="relative h-[80vh] w-full max-w-6xl">
              <Image src={images[index]} alt={`${title} — photo ${index + 1}`} fill sizes="100vw" className="object-contain" />
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Photo suivante" className="absolute right-3 z-10 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-black">
              <ChevronRight size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
