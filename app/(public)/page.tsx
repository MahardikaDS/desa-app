"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Users,
  ShoppingBag,
  MessageCircle,
  Lightbulb,
  ArrowRight,
  Star,
  Phone,
  Globe,
  Calendar,
  Camera
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import OptimizedImage from "@/components/optimized-image";

export default function Home() {

  // Mock data for UMKM products
  const featuredProducts = [
    {
      id: 1,
      name: "Sate Karang Madura",
      image: "/placeholder-umkm.svg",
      price: "Rp 25.000/porsi",
      seller: "Ibu Siti Aisyah",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Rujak Cingur Khas Bangkalan",
      image: "/placeholder-umkm.svg",
      price: "Rp 15.000/porsi",
      seller: "Pak Rahman",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Keripik Tempe Koya",
      image: "/placeholder-umkm.svg",
      price: "Rp 8.000/paket",
      seller: "Ibu Laila",
      rating: 4.7,
    },
  ];

  // Mock data for news
  const latestNews = [
    {
      id: 1,
      title: "Pembangunan Fasilitas Umum Desa",
      excerpt: "Pembangunan jalan dan drainase selesai sesuai jadwal",
      date: "15 Nov 2025",
    },
    {
      id: 2,
      title: "Pelatihan Kewirausahaan untuk Pemuda Desa",
      excerpt: "Pelatihan kewirausahaan untuk meningkatkan UMKM",
      date: "10 Nov 2025",
    },
    {
      id: 3,
      title: "Peresmian Balai Desa Baru",
      excerpt: "Balai desa baru diresmikan oleh Bupati",
      date: "5 Nov 2025",
    },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" suppressHydrationWarning>
      {/* Hero Section */}
      <div className="pt-16 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 dark:from-green-800/10 dark:to-blue-800/10 z-0"
          suppressHydrationWarning
        />

        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-20 relative z-10">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            suppressHydrationWarning
          >
            <motion.div variants={fadeInUp} suppressHydrationWarning>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-4">
                Selamat Datang di <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Desa</span> Kita
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg">
                Platform digital untuk warga, UMKM, dan informasi desa. Terhubung, transparan, dan maju bersama.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                  <Link href="/umkm">
                    Jelajahi UMKM <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-green-600 text-green-600 dark:text-green-400 dark:border-green-400">
                  <Link href="/profil">
                    Profil Desa
                  </Link>
                </Button>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">3.500 Warga</span>
                </div>
                <div className="flex items-center">
                  <ShoppingBag className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">85 UMKM</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">Desa Longkek</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex lg:justify-end justify-center" suppressHydrationWarning>
              <div className="relative">
                <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-2xl overflow-hidden shadow-xl">
                  <div className="bg-gradient-to-br from-green-400 to-blue-500 w-full h-full flex items-center justify-center">
                    <div className="text-white text-center p-4">
                      <Globe className="h-16 w-16 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold">Kantor Desa</h3>
                      <p className="text-sm opacity-80 mt-2">Foto/Video Desa</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-green-600 mr-2" />
                    <span className="font-medium">Kades: 0812-3456-7890</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* AI Widget Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
          suppressHydrationWarning
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tanya Desa AI
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Butuh informasi tentang desa? Tanyakan pada asisten AI kami yang siap membantu 24/7
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
          suppressHydrationWarning
        >
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            suppressHydrationWarning
          >
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-200 dark:border-blue-700">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-2 mr-3">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">Asisten Desa AI</h3>
                </div>
                <Button asChild>
                  <Link href="/ai">
                    Buka Chat <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                Tanya tentang: Syarat pembuatan surat, agenda desa, informasi UMKM lokal, pemerintahan desa, dan lainnya.
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
          suppressHydrationWarning
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            UMKM Pilihan
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Produk unggulan dari pelaku UMKM lokal yang bisa Anda temukan di desa kami
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          suppressHydrationWarning
        >
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              suppressHydrationWarning
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow" suppressHydrationWarning>
                <OptimizedImage
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                    <div className="flex items-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded-full">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-sm">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">Oleh: {product.seller}</p>
                  <p className="text-lg font-bold text-green-600 dark:text-green-400 mb-4">{product.price}</p>
                  <Button variant="outline" className="w-full">
                    Hubungi Penjual
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="/umkm">
              Lihat Semua UMKM <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* News Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
          suppressHydrationWarning
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Berita Terbaru
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Informasi dan kegiatan terkini yang terjadi di desa kami
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          suppressHydrationWarning
        >
          {latestNews.map((news, index) => (
            <motion.div
              key={news.id}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              suppressHydrationWarning
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Calendar className="h-12 w-12 mx-auto mb-2" />
                    <span className="text-sm">Gambar Berita</span>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{news.date}</span>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{news.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{news.excerpt}</p>
                  <Button variant="outline" className="w-full">
                    Baca Selengkapnya
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="/berita">
              Lihat Semua Berita <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Links */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
          suppressHydrationWarning
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Akses Cepat
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Temukan layanan dan informasi yang Anda butuhkan dengan cepat
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          suppressHydrationWarning
        >
          {[
            { icon: MessageCircle, title: 'Pengaduan', href: '/layanan' },
            { icon: MapPin, title: 'Profil Desa', href: '/profil' },
            { icon: ShoppingBag, title: 'UMKM', href: '/umkm' },
            { icon: Camera, title: 'Galeri', href: '/galeri' },
          ].map((link, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              suppressHydrationWarning
            >
              <Link href={link.href}>
                <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800">
                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-full p-3">
                      <link.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{link.title}</h3>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="h-8 w-8 text-green-400" />
                <span className="font-bold text-xl">DesaLongkek.id</span>
              </div>
              <p className="text-gray-400">
                Platform digital untuk warga Desa Longkek, Kecamatan Galis, Kabupaten Bangkalan. Terhubung, transparan, dan maju bersama.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/pengaduan" className="hover:text-white">Pengaduan Warga</Link></li>
                <li><Link href="/surat" className="hover:text-white">Pembuatan Surat</Link></li>
                <li><Link href="/agenda" className="hover:text-white">Agenda Desa</Link></li>
                <li><Link href="/umkm" className="hover:text-white">Pendaftaran UMKM</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Informasi</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/berita" className="hover:text-white">Berita Desa</Link></li>
                <li><Link href="/profil" className="hover:text-white">Profil Desa</Link></li>
                <li><Link href="/pemerintahan" className="hover:text-white">Pemerintahan</Link></li>
                <li><Link href="/visi-misi" className="hover:text-white">Visi & Misi</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Jl. Raya Galis No. 100</li>
                <li>Desa Longkek, Kec. Galis, Kab. Bangkalan</li>
                <li>Telp: (031) 123456</li>
                <li>Email: info@desalongkek.id</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 DesaLongkek.id. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}