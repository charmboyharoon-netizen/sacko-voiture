import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Demandes envoyées depuis le site (négociation, devis, visite, contact).
 * Chaque demande est aussi transmise par WhatsApp : la base sert d'historique.
 */
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  kind: text("kind").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  vehicleSlug: text("vehicle_slug"),
  vehicleLabel: text("vehicle_label"),
  offerPrice: integer("offer_price"),
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Inquiry = typeof inquiries.$inferSelect;
