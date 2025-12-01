"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Volume2,
  CalendarDays,
  Camera,
  MessageSquare,
  Clock,
  User,
  MapPin,
  Newspaper,
  BookOpen,
  Image as ImageIcon
} from "lucide-react";
import Link from "next/link";
import OptimizedImage from "@/components/optimized-image";

export default function BeritaPage() {
  // Mock data for news and announcements
  const newsData = [
    {
      id: 1,
      title: "Pembangunan Jembatan Gantung di Desa Longkek Tahap II",
      excerpt: "Pembangunan jembatan gantung penghubung Desa Longkek menuju Desa Konang selesai sesuai jadwal dengan kualitas yang lebih baik.",
      date: "15 Nov 2025",
      category: "berita",
      image: "/placeholder-news.svg",
      author: "Admin Desa"
    },
    {
      id: 2,
      title: "Pelatihan Pembuatan Sate Karang Madura untuk Pemuda Desa",
      excerpt: "Pelatihan kewirausahaan sate karang untuk meningkatkan jumlah UMKM khas Madura di Desa Longkek berlangsung sukses.",
      date: "10 Nov 2025",
      category: "berita",
      image: "/placeholder-news.svg",
      author: "Admin Desa"
    },
    {
      id: 3,
      title: "Peresmian Balai Desa Longkek Baru",
      excerpt: "Balai desa baru diresmikan oleh Kepala Desa dengan fasilitas yang lebih lengkap dan representatif.",
      date: "5 Nov 2025",
      category: "berita",
      image: "/placeholder-news.svg",
      author: "Admin Desa"
    },
    {
      id: 4,
      title: "Pengumuman: Jadwal Pemadaman Listrik Sementara",
      excerpt: "Pemadaman listrik akan dilakukan pada tanggal 20 November 2025 untuk pemeliharaan jaringan di wilayah Kecamatan Galis.",
      date: "18 Nov 2025",
      category: "pengumuman",
      image: "/placeholder-news.svg",
      author: "Admin Desa"
    },
    {
      id: 5,
      title: "Agenda: Musyawarah Desa Bulan Ini",
      excerpt: "Musyawarah Desa akan diselenggarakan tanggal 25 November 2025 membahas APB Desa tahun 2026 di Desa Longkek.",
      date: "17 Nov 2025",
      category: "agenda",
      image: "/placeholder-news.svg",
      author: "Admin Desa"
    },
    {
      id: 6,
      title: "Kegiatan Bakti Sosial Menyambut Hari Santri Nasional",
      excerpt: "Bakti sosial digelar oleh Karang Taruna Desa Longkek untuk membantu warga kurang mampu dan para santri.",
      date: "2 Nov 2025",
      category: "berita",
      image: "/placeholder-news.svg",
      author: "Admin Desa"
    }
  ];

  // Filter news by category
  const berita = newsData.filter(item => item.category === "berita");
  const pengumuman = newsData.filter(item => item.category === "pengumuman");
  const agenda = newsData.filter(item => item.category === "agenda");

  const getBadgeColor = (category: string) => {
    switch (category) {
      case "berita": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "pengumuman": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "agenda": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getIcon = (category: string) => {
    switch (category) {
      case "berita": return <Newspaper className="h-4 w-4" />;
      case "pengumuman": return <Volume2 className="h-4 w-4" />;
      case "agenda": return <CalendarDays className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 dark:from-green-800/10 dark:to-blue-800/10 z-0" />
        <div className="container mx-auto px-4 sm:px-6 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Informasi & Berita
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Berita terkini, pengumuman penting, dan agenda kegiatan desa
            </p>
          </motion.div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          <Button variant="outline" className="border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400">
            <Newspaper className="h-4 w-4 mr-2" />
            Berita Terkini
          </Button>
          <Button variant="outline" className="border-yellow-500 text-yellow-600 dark:text-yellow-400 dark:border-yellow-400">
            <Volume2 className="h-4 w-4 mr-2" />
            Pengumuman
          </Button>
          <Button variant="outline" className="border-green-500 text-green-600 dark:text-green-400 dark:border-green-400">
            <CalendarDays className="h-4 w-4 mr-2" />
            Agenda
          </Button>
          <Button variant="outline">
            <Camera className="h-4 w-4 mr-2" />
            Galeri
          </Button>
        </div>
      </div>

      {/* News Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {newsData.map((item) => (
            <motion.div 
              key={item.id}
              variants={fadeInUp}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div suppressHydrationWarning>
                <OptimizedImage
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${getBadgeColor(item.category)}`}>
                    <div className="flex items-center">
                      {getIcon(item.category)}
                      <span className="ml-1 capitalize">{item.category}</span>
                    </div>
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.date}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{item.excerpt}</p>
                
                <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {item.author}
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="h-3 w-3 mr-1" />
                    12 Komentar
                  </div>
                </div>
                
                <Button variant="outline" className="w-full mt-4">
                  Baca Selengkapnya
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Pagination */}
      <div className="container mx-auto px-4 sm:px-6 py-8 flex justify-center">
        <div className="flex space-x-2">
          <Button variant="outline" className="px-4">1</Button>
          <Button variant="outline" className="px-4">2</Button>
          <Button variant="outline" className="px-4">3</Button>
          <Button variant="outline" className="px-4">...</Button>
          <Button variant="outline" className="px-4">10</Button>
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
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            E-Library & Dokumentasi
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Dokumentasi kegiatan, peraturan desa, dan informasi penting lainnya
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { icon: Calendar, title: 'Agenda Desa', count: '12', description: 'Jadwal kegiatan bulan ini' },
            { icon: Camera, title: 'Galeri', count: '89', description: 'Dokumentasi kegiatan' },
            { icon: Volume2, title: 'Pengumuman', count: '7', description: 'Pengumuman terbaru' },
            { icon: MapPin, title: 'Peta Desa', count: '1', description: 'Peta interaktif' },
          ].map((link, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-full p-3">
                    <link.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{link.title}</h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400 my-2">{link.count}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{link.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}