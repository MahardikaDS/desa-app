import { pgTable, serial, text, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core";

// Enum untuk kategori berita
export const categoryEnum = pgEnum("category", ["berita", "pengumuman", "agenda"]);

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").unique().notNull(),
  content: text("content").notNull(), // Bisa HTML atau Markdown
  image: text("image"), // URL gambar
  category: categoryEnum("category").default("berita"),
  published: boolean("published").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});