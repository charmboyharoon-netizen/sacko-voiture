"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CarFront, Menu, X } from "lucide-react";
import { navLinks } from "@/config/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark text-[#17120a] shadow-[0_6px_18px_-6px_rgba(201,164,92,0.8)]">
        <CarFront size={20} strokeWidth={2.2} />
      </span>
      <span className="font-display text-lg font-semibold leading-none tracking-[0.08em] text-white">
        SACKO <span className="text-gold-gradient">VOITURE</span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1500] transition-all duration-300 ${
        scrolled || menu ? "border-b border-line bg-ink/80 py-2.5 backdrop-blur-xl" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/#accueil" aria-label="Sacko Voiture — accueil" onClick={() => setMenu(false)}>
          <Logo />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {l.label}
              <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/#vehicules" className="btn btn-gold btn-sm hidden sm:inline-flex">
            Voir les véhicules
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-white lg:hidden"
            aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            aria-label="Menu mobile"
            className="fixed inset-x-0 top-[61px] bottom-0 overflow-y-auto bg-ink/95 px-5 pb-10 pt-6 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <ul className="mx-auto grid max-w-md gap-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenu(false)}
                    className="flex min-h-14 items-center justify-between border-b border-line font-display text-2xl text-white"
                  >
                    {l.label}
                    <span className="text-gold">→</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/#vehicules" onClick={() => setMenu(false)} className="btn btn-gold mx-auto mt-8 flex max-w-md">
              Voir les véhicules
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
