import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const complaints = pgTable("complaints", {
  id: serial("id").primaryKey(),
  senderName: text("sender_name").notNull(), // Opsional bisa anonim, tapi baiknya ada nama
  message: text("message").notNull(),
  contactInfo: text("contact_info"), // Email/WA pelapor (opsional)
  status: text("status").default("pending"), // pending, process, done
  createdAt: timestamp("created_at").defaultNow(),
});