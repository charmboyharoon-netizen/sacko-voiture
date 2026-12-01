import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Check, ChevronRight, Cog, Cpu, Fuel, Gauge, Globe2, Info, Palette, Users } from "lucide-react";
import { getVehicle, relatedVehicles, vehicleLabel, vehicles } from "@/data/vehicles";
import { siteConfig } from "@/config/site";
import { formatGNF, formatKm } from "@/lib/format";
import VehicleGallery from "@/components/VehicleGallery";
import VehicleActions from "@/components/VehicleActions";
import VehicleCard from "@/components/VehicleCard";

type Params = { slug: string };

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) return { title: "Véhicule introuvable" };
  const title = `${vehicleLabel(v)} d'occasion à Conakry`;
  const description = `${vehicleLabel(v)} — ${formatKm(v.mileage)}, ${v.fuel.toLowerCase()}, boîte ${v.transmission.toLowerCase()}, ${formatGNF(v.price)}. Négociez le prix ou demandez un devis auprès de Sacko Voiture.`;
  return {
    title,
    description,
    alternates: { canonical: `/vehicules/${v.slug}` },
    openGraph: { title, description, images: [{ url: v.images[0] }] },
  };
}

export default async function VehiclePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const v = getVehicle(slug);
  if (!v) notFound();

  const title = vehicleLabel(v);
  const specs: [string, string][] = [
    ["Marque", v.brand],
    ["Modèle", v.model],
    ["Année", String(v.year)],
    ["Kilométrage", formatKm(v.mileage)],
    ["Carburant", v.fuel],
    ["Boîte de vitesses", v.transmission],
    ["Moteur", v.engine],
    ["Catégorie", v.category],
    ["Transmission / traction", v.drive],
    ["Places", String(v.seats)],
    ["Couleur extérieure", v.exteriorColor],
    ["Pays d'importation", v.importCountry],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: title,
    brand: { "@type": "Brand", name: v.brand },
    model: v.model,
    vehicleModelDate: String(v.year),
    mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileage, unitCode: "KMT" },
    fuelType: v.fuel,
    vehicleTransmission: v.transmission,
    color: v.exteriorColor,
    image: v.images.map((i) => `${siteConfig.url}${i}`),
    offers: { "@type": "Offer", price: v.price, priceCurrency: "GNF", availability: "https://schema.org/InStock" },
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-400">
        <Link href="/" className="transition hover:text-gold-light">Accueil</Link>
        <ChevronRight size={14} />
        <Link href="/#vehicules" className="transition hover:text-gold-light">Nos véhicules</Link>
        <ChevronRight size={14} />
        <span className="text-white">{title}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <VehicleGallery images={v.images} title={title} />

          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold">Description</h2>
            <p className="mt-4 leading-relaxed text-zinc-300">{v.description}</p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              <strong className="text-zinc-200">Intérieur :</strong> {v.interior}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold">Spécifications</h2>
            <dl className="mt-5 grid overflow-hidden rounded-2xl border border-line sm:grid-cols-2">
              {specs.map(([k, val], i) => (
                <div key={k} className={`flex items-center justify-between gap-4 px-5 py-3.5 text-sm ${i % 4 < 2 ? "bg-white/[0.03]" : ""} border-b border-line last:border-b-0`}>
                  <dt className="text-zinc-400">{k}</dt>
                  <dd className="text-right font-medium">{val}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold">Équipements</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {v.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-zinc-300">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/15 text-gold-light"><Check size={14} /></span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-zinc-500">Équipements à confirmer avec le vendeur lors de votre visite.</p>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="panel p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{v.brand}</p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {v.model} <span className="text-zinc-400">{v.year}</span>
            </h1>
            <p className="mt-4 text-3xl font-bold text-gold-gradient sm:text-4xl">{formatGNF(v.price)}</p>
            <p className="mt-1 text-xs text-zinc-500">Prix négociable — faites votre offre.</p>

            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Fact icon={<Calendar size={16} />} label="Année" value={String(v.year)} />
              <Fact icon={<Gauge size={16} />} label="Kilométrage" value={formatKm(v.mileage)} />
              <Fact icon={<Fuel size={16} />} label="Carburant" value={v.fuel} />
              <Fact icon={<Cog size={16} />} label="Boîte" value={v.transmission} />
              <Fact icon={<Cpu size={16} />} label="Moteur" value={v.engine} />
              <Fact icon={<Palette size={16} />} label="Couleur" value={v.exteriorColor} />
              <Fact icon={<Globe2 size={16} />} label="Importé de" value={v.importCountry} />
              <Fact icon={<Users size={16} />} label="Places" value={String(v.seats)} />
            </ul>

            <div className="mt-7">
              <VehicleActions vehicle={v} />
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold/20 bg-gold/[0.05] p-3.5 text-xs leading-relaxed text-zinc-400">
              <Info size={16} className="mt-0.5 shrink-0 text-gold" />
              Annonce de démonstration : les informations et photos sont des exemples, à remplacer par le véhicule réel.
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold">Vous pourriez aussi aimer</h2>
          <Link href="/#vehicules" className="hidden text-sm font-medium text-gold transition hover:text-gold-light sm:block">
            Voir tout le catalogue →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {relatedVehicles(v).map((r, i) => (
            <VehicleCard key={r.slug} vehicle={r} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <li className="flex items-start gap-2.5 rounded-xl border border-line bg-white/[0.03] p-3">
      <span className="mt-0.5 text-gold">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500">{label}</p>
        <p className="truncate font-medium" title={value}>{value}</p>
      </div>
    </li>
  );
}
