"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Cog, Fuel, Gauge, Globe2, Calendar, Cpu } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { vehicleLabel } from "@/data/vehicles";
import { formatGNF, formatKm } from "@/lib/format";
import { useInquiry } from "@/components/InquiryProvider";

export default function VehicleCard({ vehicle, index = 0 }: { vehicle: Vehicle; index?: number }) {
  const { openInquiry } = useInquiry();
  const href = `/vehicules/${vehicle.slug}`;

  return (
    <motion.article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_30px_60px_-30px_rgba(201,164,92,0.35)]"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.05 }}
    >
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" aria-label={`Voir les détails : ${vehicleLabel(vehicle)}`}>
        <div className="shine absolute inset-0 z-10 overflow-hidden" />
        <Image
          src={vehicle.images[0]}
          alt={`${vehicleLabel(vehicle)} — ${vehicle.exteriorColor}`}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-black/20" />
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light backdrop-blur-md">
          {vehicle.category}
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-300 backdrop-blur-md">
          Exemple
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{vehicle.brand}</p>
        <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">
          <Link href={href} className="transition-colors hover:text-gold-light">
            {vehicle.model} <span className="text-zinc-400">{vehicle.year}</span>
          </Link>
        </h3>
        <p className="mt-3 text-2xl font-bold text-gold-gradient">{formatGNF(vehicle.price)}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3 text-[13px] text-zinc-300">
          <Spec icon={<Calendar size={15} />} label="Année" value={String(vehicle.year)} />
          <Spec icon={<Gauge size={15} />} label="Kilométrage" value={formatKm(vehicle.mileage)} />
          <Spec icon={<Fuel size={15} />} label="Carburant" value={vehicle.fuel} />
          <Spec icon={<Cog size={15} />} label="Boîte" value={vehicle.transmission} />
          <Spec icon={<Cpu size={15} />} label="Moteur" value={vehicle.engine} />
          <Spec icon={<Globe2 size={15} />} label="Import" value={vehicle.importCountry} />
        </dl>

        <div className="mt-6 grid gap-2.5 pt-1 sm:grid-cols-2">
          <Link href={href} className="btn btn-ghost btn-sm">
            Voir les détails
          </Link>
          <button
            type="button"
            className="btn btn-gold btn-sm"
            onClick={() => openInquiry({ kind: "negotiate", vehicle })}
          >
            Faire une offre
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-gold">{icon}</span>
      <div className="min-w-0">
        <dt className="sr-only">{label}</dt>
        <dd className="truncate" title={`${label} : ${value}`}>
          {value}
        </dd>
      </div>
    </div>
  );
}
