"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Info, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import VehicleCard from "@/components/VehicleCard";
import { useInquiry } from "@/components/InquiryProvider";
import { brands, categories, fuels, transmissions, vehicles } from "@/data/vehicles";
import type { BodyCategory } from "@/data/vehicles";

const priceRanges = [
  { id: "all", label: "Tous les prix", min: 0, max: Infinity },
  { id: "p1", label: "Moins de 60 M GNF", min: 0, max: 60_000_000 },
  { id: "p2", label: "60 M – 100 M GNF", min: 60_000_000, max: 100_000_000 },
  { id: "p3", label: "100 M – 150 M GNF", min: 100_000_000, max: 150_000_000 },
  { id: "p4", label: "150 M – 220 M GNF", min: 150_000_000, max: 220_000_000 },
  { id: "p5", label: "Plus de 220 M GNF", min: 220_000_000, max: Infinity },
];

const years = Array.from(new Set(vehicles.map((v) => v.year))).sort((a, b) => b - a);

const sorts = [
  { id: "recent", label: "Plus récents" },
  { id: "price-asc", label: "Prix croissant" },
  { id: "price-desc", label: "Prix décroissant" },
  { id: "km-asc", label: "Kilométrage croissant" },
];

const PAGE = 9;

const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Inventory() {
  const { openInquiry } = useInquiry();
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("all");
  const [model, setModel] = useState("all");
  const [price, setPrice] = useState("all");
  const [year, setYear] = useState("all");
  const [category, setCategory] = useState<BodyCategory | "all">("all");
  const [fuel, setFuel] = useState("all");
  const [transmission, setTransmission] = useState("all");
  const [sort, setSort] = useState("recent");
  const [showFilters, setShowFilters] = useState(false);
  const [visible, setVisible] = useState(PAGE);

  const models = useMemo(
    () =>
      Array.from(new Set(vehicles.filter((v) => brand === "all" || v.brand === brand).map((v) => v.model))).sort(),
    [brand],
  );

  const results = useMemo(() => {
    const range = priceRanges.find((r) => r.id === price) ?? priceRanges[0];
    const needle = normalize(q.trim());
    const list = vehicles.filter((v) => {
      if (brand !== "all" && v.brand !== brand) return false;
      if (model !== "all" && v.model !== model) return false;
      if (v.price < range.min || v.price >= range.max) return false;
      if (year !== "all" && v.year < Number(year)) return false;
      if (category !== "all" && v.category !== category) return false;
      if (fuel !== "all" && v.fuel !== fuel) return false;
      if (transmission !== "all" && v.transmission !== transmission) return false;
      if (needle) {
        const hay = normalize(
          `${v.brand} ${v.model} ${v.year} ${v.category} ${v.fuel} ${v.transmission} ${v.importCountry} ${v.exteriorColor} ${v.engine}`,
        );
        if (!needle.split(/\s+/).every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    list.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "km-asc") return a.mileage - b.mileage;
      return b.year - a.year || a.price - b.price;
    });
    return list;
  }, [q, brand, model, price, year, category, fuel, transmission, sort]);

  const activeCount = [brand, model, price, year, fuel, transmission].filter((v) => v !== "all").length + (category !== "all" ? 1 : 0);

  const reset = () => {
    setQ("");
    setBrand("all");
    setModel("all");
    setPrice("all");
    setYear("all");
    setCategory("all");
    setFuel("all");
    setTransmission("all");
    setVisible(PAGE);
  };

  // Toute modification de filtre ramène la pagination au début.
  const update = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setVisible(PAGE);
  };

  return (
    <section id="vehicules" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div id="recherche" className="scroll-mt-24">
        <p className="eyebrow">Notre catalogue</p>
        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2>
            <BlurText text="Nos véhicules" delay={120} className="section-title" />
          </h2>
          <p className="max-w-xl text-zinc-400">
            Recherchez par marque, modèle, budget ou année. Trouvez le véhicule qui correspond à vos besoins puis
            négociez directement avec Sacko Voiture.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/25 bg-gold/[0.06] p-4 text-sm text-zinc-300">
          <Info className="mt-0.5 shrink-0 text-gold" size={18} />
          <p>
            <strong className="text-gold-light">Annonces de démonstration :</strong> les véhicules, prix, kilométrages
            et photos ci-dessous sont des exemples que le concessionnaire remplacera par son stock réel.
          </p>
        </div>

        {/* Recherche + filtres */}
        <div className="panel mt-8 p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Rechercher un véhicule</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={20} />
              <input
                id="search-input"
                type="search"
                value={q}
                onChange={(e) => update(setQ)(e.target.value)}
                placeholder="Rechercher : Toyota, SUV, diesel, Corée du Sud…"
                className="field !min-h-14 !pl-12 !text-base"
              />
            </label>
            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              aria-expanded={showFilters}
              aria-controls="filters-panel"
              className="btn btn-ghost !min-h-14 lg:hidden"
            >
              <SlidersHorizontal size={18} /> Filtres
              {activeCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-black">
                  {activeCount}
                </span>
              )}
            </button>
          </div>

          <div id="filters-panel" className={`${showFilters ? "grid" : "hidden"} mt-4 gap-3 sm:grid-cols-2 lg:grid lg:grid-cols-4`}>
            <Select label="Marque" value={brand} onChange={(v) => { update(setBrand)(v); setModel("all"); }} options={[["all", "Toutes les marques"], ...brands.map((b) => [b, b] as [string, string])]} />
            <Select label="Modèle" value={model} onChange={update(setModel)} options={[["all", "Tous les modèles"], ...models.map((m) => [m, m] as [string, string])]} />
            <Select label="Budget" value={price} onChange={update(setPrice)} options={priceRanges.map((r) => [r.id, r.label] as [string, string])} />
            <Select label="Année" value={year} onChange={update(setYear)} options={[["all", "Toutes les années"], ...years.map((y) => [String(y), `${y} et plus`] as [string, string])]} />
            <Select label="Carburant" value={fuel} onChange={update(setFuel)} options={[["all", "Tous carburants"], ...fuels.map((f) => [f, f] as [string, string])]} />
            <Select label="Boîte de vitesses" value={transmission} onChange={update(setTransmission)} options={[["all", "Toutes les boîtes"], ...transmissions.map((t) => [t, t] as [string, string])]} />
            <Select label="Trier par" value={sort} onChange={setSort} options={sorts.map((s) => [s.id, s.label] as [string, string])} />
            <div className="flex items-end">
              <button type="button" onClick={reset} className="btn btn-ghost btn-sm w-full !min-h-[46px]">
                <RotateCcw size={16} /> Réinitialiser
              </button>
            </div>
          </div>

          {/* Catégories */}
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1 hide-scrollbar" role="group" aria-label="Type de véhicule">
            {(["all", ...categories] as const).map((c) => {
              const on = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => update(setCategory)(c)}
                  className={`min-h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium transition ${
                    on
                      ? "border-gold bg-gold text-[#17120a]"
                      : "border-line text-zinc-300 hover:border-gold/60 hover:text-white"
                  }`}
                >
                  {c === "all" ? "Tous les types" : c}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className="mt-8 flex items-center justify-between gap-4" aria-live="polite">
        <p className="text-sm text-zinc-400">
          <span className="font-semibold text-white">{results.length}</span> véhicule{results.length > 1 ? "s" : ""} trouvé
          {results.length > 1 ? "s" : ""}
        </p>
        {(activeCount > 0 || q) && (
          <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-gold transition hover:text-gold-light">
            <X size={15} /> Effacer les filtres
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.slice(0, visible).map((v, i) => (
              <VehicleCard key={v.slug} vehicle={v} index={i} />
            ))}
          </div>
          {visible < results.length && (
            <div className="mt-10 text-center">
              <button type="button" onClick={() => setVisible((n) => n + PAGE)} className="btn btn-ghost">
                Voir plus de véhicules ({results.length - visible})
              </button>
            </div>
          )}
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="panel mt-6 px-6 py-16 text-center"
        >
          <p className="font-display text-2xl font-semibold">Aucun véhicule ne correspond à votre recherche</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
            Modifiez vos filtres, ou dites-nous ce que vous cherchez : Sacko Voiture vous aide à trouver le véhicule idéal.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={reset} className="btn btn-ghost">
              <RotateCcw size={16} /> Réinitialiser les filtres
            </button>
            <button type="button" onClick={() => openInquiry({ kind: "general" })} className="btn btn-gold">
              Demander un véhicule
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="grid gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-400">
      {label}
      <select className="field normal-case tracking-normal" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
