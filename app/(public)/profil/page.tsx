"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  MapPin,
  Calendar,
  Building2,
  History,
  Eye,
  Target,
  Phone,
  Mail,
  Home
} from "lucide-react";
import Link from "next/link";
import OptimizedImage from "@/components/optimized-image";

export default function ProfilDesaPage() {
  // Mock data for the village profile
  const villageInfo = {
    name: "Desa Longkek",
    location: "Kecamatan Galis, Kabupaten Bangkalan",
    population: "3,500 jiwa",
    area: "2.8 km²",
    established: "1945",
    motto: "Rukun, Mandiri, dan Bermartabat"
  };

  const vision = "Menjadi desa yang maju, mandiri, dan berbudaya dengan masyarakat yang berdaya saing tinggi berbasis potensi lokal.";
  const mission = [
    "Meningkatkan kesejahteraan masyarakat melalui pemberdayaan ekonomi berbasis potensi lokal",
    "Meningkatkan kualitas pendidikan dan kesehatan masyarakat",
    "Mengembangkan potensi wisata dan UMKM desa berbasis kearifan lokal",
    "Meningkatkan transparansi dan partisipasi masyarakat dalam pemerintahan desa"
  ];

  const governmentStructure = [
    { position: "Kepala Desa", name: "Bapak Achmad Suyuti", contact: "0812-3456-1234" },
    { position: "Sekretaris Desa", name: "Ibu Sri Handayani", contact: "0812-3456-1235" },
    { position: "Kaur Keuangan", name: "Bapak Muhammad Rizal", contact: "0812-3456-1236" },
    { position: "Kaur Umum", name: "Ibu Ratna Sari", contact: "0812-3456-1237" },
    { position: "Kaur Pemerintahan", name: "Bapak Agus Salim", contact: "0812-3456-1238" },
    { position: "Kasi Pelayanan", name: "Ibu Fitri Lestari", contact: "0812-3456-1239" },
    { position: "Kasi Kesejahteraan", name: "Bapak Joko Widodo", contact: "0812-3456-1240" },
    { position: "Kasi Pemberdayaan", name: "Ibu Dewi Kartika", contact: "0812-3456-1241" }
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
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-blue-500/10 dark:from-green-800/10 dark:to-blue-800/10 z-0" />
        <div className="container mx-auto px-4 sm:px-6 py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
            suppressHydrationWarning
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Profil Desa
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Informasi lengkap tentang Desa Longkek, sejarah, struktur pemerintahan, dan visi misi kami
            </p>
          </motion.div>
        </div>
      </div>

      {/* Village Info Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          suppressHydrationWarning
        >
          {[
            { icon: Home, label: "Nama Desa", value: villageInfo.name },
            { icon: MapPin, label: "Lokasi", value: villageInfo.location },
            { icon: Users, label: "Jumlah Penduduk", value: villageInfo.population },
            { icon: Calendar, label: "Berdiri Sejak", value: villageInfo.established },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              suppressHydrationWarning
            >
              <Card className="p-6 text-center bg-white dark:bg-gray-800">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-full p-3">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.label}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.value}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* About Section */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-16"
          suppressHydrationWarning
        >
          <Card className="p-8 bg-white dark:bg-gray-800">
            <div className="flex items-center mb-6">
              <History className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Tentang Desa</h2>
            </div>
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <p className="text-lg mb-4">
                Desa Longkek merupakan salah satu desa yang berada di Kecamatan Galis, Kabupaten Bangkalan.
                Desa ini memiliki luas wilayah sekitar {villageInfo.area} dengan jumlah penduduk sebanyak {villageInfo.population}.
              </p>
              <p className="text-lg mb-4">
                Desa ini dikenal dengan keramahan masyarakatnya serta potensi alam yang indah.
                Letaknya strategis dengan akses jalan yang cukup baik, memudahkan masyarakat untuk beraktifitas.
              </p>
              <p className="text-lg">
                Motto Desa Longkek adalah "{villageInfo.motto}", yang mencerminkan semangat gotong royong
                dan semangat untuk terus berkembang bersama.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            suppressHydrationWarning
          >
            <Card className="p-8 bg-white dark:bg-gray-800">
              <div className="flex items-center mb-6">
                <Eye className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Visi Desa</h2>
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                {vision}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Visi ini merupakan arahan dan tujuan akhir yang ingin dicapai oleh pemerintah desa
                dalam jangka waktu tertentu.
              </p>
            </Card>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            suppressHydrationWarning
          >
            <Card className="p-8 bg-white dark:bg-gray-800">
              <div className="flex items-center mb-6">
                <Target className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Misi Desa</h2>
              </div>
              <ul className="space-y-4">
                {mission.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-full h-6 w-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 dark:text-gray-400 mt-4">
                Misi-misi ini merupakan upaya konkret untuk mewujudkan visi Desa Longkek yang makmur dan mandiri.
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Government Structure */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-16"
          suppressHydrationWarning
        >
          <div className="flex items-center mb-6">
            <Building2 className="h-8 w-8 text-green-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Struktur Pemerintahan Desa</h2>
          </div>

          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              {governmentStructure.map((member, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div suppressHydrationWarning>
                    <OptimizedImage
                      src="/placeholder-profile.svg"
                      alt={member.name}
                      width={60}
                      height={60}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{member.position}</h3>
                    <p className="text-gray-700 dark:text-gray-300">{member.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center mt-1">
                      <Phone className="h-4 w-4 mr-1" />
                      {member.contact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Map Section */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          suppressHydrationWarning
        >
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
            <div className="flex items-center mb-6">
              <MapPin className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Peta Desa</h2>
            </div>
            <div className="bg-gradient-to-br from-green-400 to-blue-500 h-64 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <MapPin className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-xl font-semibold">Peta Desa Longkek</h3>
                <p className="text-sm opacity-80 mt-2">Gambar peta interaktif desa</p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                Lokasi Desa Longkek yang strategis memudahkan akses ke berbagai fasilitas umum dan ekonomi.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-center text-white"
          suppressHydrationWarning
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ingin Mengenal Lebih Jauh?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Jelajahi lebih banyak informasi tentang desa kami atau hubungi pemerintah desa langsung.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild className="bg-white text-green-600 hover:bg-gray-100">
              <Link href="/layanan">
                Hubungi Kami
              </Link>
            </Button>
            <Button asChild variant="secondary" className="bg-transparent border-white text-white hover:bg-white/10">
              <Link href="/berita">
                Berita Desa
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}