"use client";

import Link from "next/link";
import FuzzyText from "@/components/reactbits/FuzzyText";

export default function NotFound() {
  return (
    <div className="grid min-h-[80svh] place-items-center px-5 pt-24 text-center">
      <div>
        <div className="flex justify-center">
          <FuzzyText
            fontSize="clamp(5rem, 22vw, 14rem)"
            fontWeight={800}
            className="font-display"
            gradient={["#ecd391", "#c9a45c", "#9a7733"]}
            baseIntensity={0.2}
            hoverIntensity={0.6}
            enableHover
            glitchMode
            glitchInterval={2500}
            glitchDuration={250}
            fuzzRange={30}
          >
            404
          </FuzzyText>
        </div>
        <p className="mt-4 font-display text-2xl font-semibold">Cette page a pris la route.</p>
        <p className="mx-auto mt-2 max-w-md text-zinc-400">
          La page ou le véhicule que vous cherchez n&apos;existe plus. Retrouvez tout notre catalogue en un clic.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/#vehicules" className="btn btn-gold">Voir les véhicules</Link>
          <Link href="/" className="btn btn-ghost">Retour à l&apos;accueil</Link>
        </div>
      </div>
    </div>
  );
}
