import { pgTable, serial, text, timestamp, boolean, integer, decimal, pgEnum } from "drizzle-orm/pg-core";

// --- AUTHENTICATION (Better Auth) ---
// Better Auth akan mengelola tabel user/session secara otomatis,
// tapi kita definisikan tabel user dasar untuk Admin.
export const users = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified")
        .$defaultFn(() => false)
        .notNull(),
  image: text("image"),
  createdAt: timestamp("created_at")
        .$defaultFn(() => /* @__PURE__ */ new Date())
        .notNull(),
  updatedAt: timestamp("updated_at")
        .$defaultFn(() => /* @__PURE__ */ new Date())
        .notNull(),
  // Field khusus admin jika diperlukan role manajemen di masa depan
  role: text("role").default("admin"),
});

export const sessions = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id").notNull().references(() => users.id),
});

export const accounts = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => users.id),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  expiresAt: timestamp("expires_at"),
  password: text("password"),
});

// --- KONTEN DESA ---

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

// --- UMKM (Marketplace) ---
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

// --- PENGADUAN WARGA ---
export const complaints = pgTable("complaints", {
  id: serial("id").primaryKey(),
  senderName: text("sender_name").notNull(), // Opsional bisa anonim, tapi baiknya ada nama
  message: text("message").notNull(),
  contactInfo: text("contact_info"), // Email/WA pelapor (opsional)
  status: text("status").default("pending"), // pending, process, done
  createdAt: timestamp("created_at").defaultNow(),
});