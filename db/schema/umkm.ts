import { pgTable, serial, text, timestamp, decimal } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  sellerName: text("seller_name").notNull(), // Nama Warga
  sellerPhone: text("seller_phone").notNull(), // No WA Warga (628...)
  image: text("image"), // URL Foto Produk
  category: text("category").notNull(), // Makanan, Kerajinan, Jasa
  createdAt: timestamp("created_at").defaultNow(),
});