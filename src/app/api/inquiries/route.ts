import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";

export const dynamic = "force-dynamic";

const KINDS = new Set(["contact", "negotiate", "quote", "visit", "general"]);

function clean(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim().slice(0, max);
  return v.length ? v : null;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const kind = clean(body.kind, 20) ?? "general";

  if (!name || !phone || phone.replace(/\D/g, "").length < 8 || !KINDS.has(kind)) {
    return NextResponse.json({ ok: false, error: "Nom ou téléphone invalide." }, { status: 400 });
  }

  const offerRaw = typeof body.offerPrice === "number" ? body.offerPrice : null;
  const offerPrice = offerRaw && Number.isFinite(offerRaw) && offerRaw > 0 && offerRaw < 2_000_000_000 ? Math.round(offerRaw) : null;

  try {
    await db.insert(inquiries).values({
      kind,
      name,
      phone,
      vehicleSlug: clean(body.vehicleSlug, 120),
      vehicleLabel: clean(body.vehicleLabel, 160),
      offerPrice,
      message: clean(body.message, 2000),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Impossible d'enregistrer la demande", error);
    // L'envoi WhatsApp reste possible même si l'historique échoue.
    return NextResponse.json({ ok: false, error: "Enregistrement indisponible." }, { status: 500 });
  }
}
