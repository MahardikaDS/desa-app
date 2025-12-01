### **A. FRONTEND (Halaman Publik / Warga)**
*Halaman ini dapat diakses siapa saja tanpa Login.*

#### **1. Beranda (Home)**
* *Hero Banner:* Foto/Video Desa & Sambutan Kades.
* *Widget AI:* Tombol "Tanya Desa".
* *Highlight:* 3 Produk UMKM Pilihan & Berita Terbaru.
* *Pintasan:* Tombol ke Pengaduan.

#### **2. Profil Desa**
* **Tentang Desa** (Sejarah, Visi Misi, Peta).
* **Pemerintahan** (Struktur Organisasi, Profil Perangkat).

#### **3. Informasi & Berita**
* **Berita Terkini** (List artikel kegiatan).
* **Pengumuman** (Info penting).
* **Agenda Desa** (Kalender).
* **Galeri** (Dokumentasi).

#### **4. UMKM (Etalase Produk)**
* **Katalog Produk**
    * Tampilan *Grid* foto produk warga.
    * Filter Kategori (Makanan, Kerajinan, Jasa).
    * Kolom Pencarian (Search).
* **Detail Produk**
    * Foto Besar.
    * Deskripsi & Harga.
    * Info Penjual (Nama & Alamat).
    * **Tombol Aksi:** "Hubungi Penjual via WhatsApp" (Link langsung ke WA warga pemilik usaha).
    * *(Tidak ada menu daftar/input produk disini)*

#### **5. Layanan Warga**
* **Pengaduan** (Formulir sederhana untuk kirim kritik/saran ke admin).

#### **6. Tanya AI**
* *Chat Interface* untuk bertanya seputar data yang ada di website.

---

### **B. BACKEND (Halaman Admin / Operator)**
*Halaman khusus Operator Desa (Login Required).*

#### **1. Dashboard**
* Statistik Pengunjung.
* Notifikasi Pengaduan Masuk.

#### **2. Manajemen Berita (Blog)**
* Tambah/Edit/Hapus Berita & Pengumuman.
* Kelola Galeri Foto.

#### **3. Manajemen Profil**
* Update Struktur Organisasi & Visi Misi.

#### **4. Manajemen UMKM (Full Control)**
* **Tambah Produk Baru:** Operator menginput data produk milik warga (Upload foto, tulis nama produk, harga, nomor WA penjual).
* **List Produk:** Edit atau Hapus produk yang sudah tidak dijual/habis.
* **Kategori:** Mengatur kategori produk (Misal: Kuliner, Fashion, Agrobisnis).

#### **5. Manajemen Pengaduan**
* Kotak Masuk (Inbox) pesan dari warga.
* Status Pengaduan (Belum Dibaca / Sudah Ditindaklanjuti).

#### **6. Manajemen AI**
* Update konteks/data agar AI bisa menjawab pertanyaan terbaru.

#### **7. Pengaturan**
* Ganti Password Admin.
* Identitas Website.

---

Database skema 
import { pgTable, serial, text, timestamp, boolean, integer, decimal, pgEnum } from "drizzle-orm/pg-core";

// --- AUTHENTICATION (Better Auth) ---
// Better Auth akan mengelola tabel user/session secara otomatis, 
// tapi kita definisikan tabel user dasar untuk Admin.
export const users = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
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


Berikut adalah **Alur Sistem (System Flow)** yang dirancang berdasarkan kebutuhan Anda: **Warga tidak perlu login**, **Admin sebagai pengelola penuh**, dan **Tech Stack** modern yang Anda pilih.

Saya membagi alur ini menjadi 3 perspektif: **Alur Warga (Public)**, **Alur Admin (Operator)**, dan **Alur Kerja AI**.

-----

### **1. Diagram Alur Utama (High Level)**

Secara garis besar, sistem bekerja seperti ini:

```mermaid
graph TD
    %% Aktor
    Warga((Warga/Pengunjung))
    Admin((Operator Desa))
    
    %% Sistem
    System[Website Desa]
    DB[(Supabase DB)]
    AI_Service[AI Chatbot Service]
    WA_App[WhatsApp]

    %% Alur Warga
    Warga -- 1. Akses Website --> System
    System -- 2. Tampilkan Berita/Profil --> Warga
    Warga -- 3. Tanya Info --> AI_Service
    AI_Service -- Retrieve Context --> DB
    Warga -- 4. Lihat UMKM --> System
    System -- 5. Klik Beli --> WA_App
    Warga -- 6. Kirim Pengaduan --> DB

    %% Alur Admin
    Admin -- Login (Better Auth) --> System
    System -- Verifikasi --> DB
    Admin -- Input Data UMKM --> DB
    Admin -- Update Berita/Profil --> DB
    Admin -- Cek Pengaduan --> DB
```

-----

### **2. Detail Alur Pengguna (Warga/Public)**

*Sifat: Read-Only & Interaction (tanpa Login)*

#### **A. Alur Belanja UMKM (O2O - Online to Offline)**

1.  **Akses:** Warga membuka menu "UMKM".
2.  **Browsing:** Warga melihat daftar produk (bisa filter kategori/cari nama).
3.  **Detail:** Warga klik produk untuk melihat deskripsi detail.
4.  **Aksi:** Warga tertarik dan klik tombol **"Beli via WhatsApp"**.
5.  **Redirect:** Sistem membuka aplikasi WhatsApp dengan pesan *template*:
    > *"Halo, saya lihat [Nama Produk] di website desa. Apakah stok masih ada?"*
6.  **Transaksi:** Negosiasi dan pembayaran terjadi secara langsung di WhatsApp antara Warga dan Penjual (di luar sistem website).

#### **B. Alur Pengaduan**

1.  **Akses:** Warga membuka menu "Layanan/Pengaduan".
2.  **Input:** Mengisi form sederhana:
      * Nama (Boleh anonim/nama asli).
      * Kontak (WA/Email - agar bisa dihubungi balik).
      * Isi Pesan/Aduan.
3.  **Submit:** Data dikirim ke server.
4.  **Feedback:** Muncul pesan sukses *"Laporan Anda telah dikirim ke operator desa"*.

#### **C. Alur Tanya Jawab AI**

1.  **Interaksi:** Warga mengetik pertanyaan di kolom chat AI (misal: *"Apa syarat bikin KTP?"*).
2.  **Proses:** Sistem mengirim pertanyaan ke API Route.
3.  **Retrieval:** Sistem mengambil data teks terkait (dari halaman profil/berita) di database.
4.  **Respon:** AI menjawab berdasarkan data tersebut.

-----

### **3. Detail Alur Admin (Operator Desa)**

*Sifat: Full Control (Create, Read, Update, Delete)*

#### **A. Alur Autentikasi**

1.  Akses `/login`.
2.  Masuk menggunakan Email & Password.
3.  Validasi via **Better Auth**.
4.  Jika sukses -\> Redirect ke Dashboard.

#### **B. Alur Manajemen UMKM (Gatekeeper)**

Karena warga tidak bisa input sendiri, alurnya adalah:

1.  **Terima Data:** Warga datang ke kantor desa atau WA ke operator membawa foto produk & deskripsi.
2.  **Input:** Admin login -\> Menu UMKM -\> "Tambah Produk".
3.  **Form:** Admin mengisi: Nama Produk, Harga, Deskripsi, Foto, dan **Nomor WA Warga (Penjual)**.
4.  **Publish:** Klik Simpan. Produk langsung tayang di halaman publik.

#### **C. Alur Manajemen Pengaduan**

1.  **Notifikasi:** Admin melihat counter pesan masuk di Dashboard.
2.  **Review:** Membuka menu Pengaduan.
3.  **Tindak Lanjut:**
      * Membaca keluhan.
      * Menghubungi warga via nomor kontak yang dilampirkan (jika ada).
      * Mengubah status aduan menjadi "Selesai" jika sudah ditangani (hanya untuk arsip internal).

-----

### **4. Alur Teknis & Data (Technical Flow)**

Ini menjelaskan bagaimana **Next.js 15**, **Drizzle**, dan **AI** bekerja di belakang layar.

#### **A. Data Fetching (Server Components)**

1.  **Request:** User buka halaman `/berita`.
2.  **Server:** Next.js App Router (Server Component) memanggil `db.select().from(posts)`.
3.  **Drizzle ORM:** Mengubah query TS menjadi SQL dan menembak ke **Supabase (PostgreSQL)**.
4.  **Render:** Data dikembalikan dalam format HTML statis (SSR) ke browser user (Sangat cepat & SEO Friendly).

#### **B. Alur Kecerdasan Buatan (RAG - Retrieval Augmented Generation)**

Agar AI tahu tentang desa Anda, alurnya:

1.  **Data Preparation (Embeddings/Context):**
      * Saat Admin menyimpan "Profil Desa" atau "Syarat Surat", sistem menyimpan teks tersebut sebagai konteks.
2.  **Chat Request:**
      * User: *"Siapa kepala desanya?"*
      * API Route: Mengambil konteks data profil dari database.
3.  **LLM Processing:**
      * Prompt dikirim ke AI: *"Gunakan data ini: [Data Profil Desa]. Jawab pertanyaan user: Siapa kepala desanya?"*
4.  **Streaming Response:**
      * Jawaban AI di-*stream* text-per-text ke UI user agar terasa responsif.

Apakah alur ini cukup jelas untuk mulai di-*coding*?