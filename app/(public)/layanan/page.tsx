"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  User,
  AlertTriangle,
  CheckCircle,
  Send,
  Home,
  Calendar,
  FileText
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function LayananWargaPage() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ name: "", contact: "", message: "" });
        setIsSubmitted(false);
      }, 3000);
    }, 1500);
  };

  const layananUnggulan = [
    {
      id: 1,
      title: "Pengaduan Warga",
      description: "Sampaikan kritik, saran, atau masalah yang ada di Desa Longkek",
      icon: MessageCircle,
      href: "/layanan/pengaduan"
    },
    {
      id: 2,
      title: "Pembuatan Surat",
      description: "Permohonan surat keterangan, izin, dan administrasi lainnya",
      icon: FileText,
      href: "/surat"
    },
    {
      id: 3,
      title: "Agenda Desa",
      description: "Informasi kegiatan dan acara yang akan diselenggarakan di Desa Longkek",
      icon: Calendar,
      href: "/berita/agenda"
    },
    {
      id: 4,
      title: "Pendaftaran UMKM",
      description: "Daftarkan usaha mikro dan kecil di Desa Longkek",
      icon: Home,
      href: "/umkm/daftar"
    }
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
              Layanan Warga Desa Longkek
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Layanan pengaduan, informasi, dan pelayanan administrasi desa untuk warga Desa Longkek
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <motion.div 
            className="lg:col-span-2"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-white dark:bg-gray-800">
              <div className="flex items-center mb-6">
                <MessageCircle className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Kirim Pengaduan</h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Sampaikan kritik, saran, atau masalah yang Anda alami. Kami akan menindaklanjuti 
                pengaduan Anda dengan segera.
              </p>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Pengaduan Diterima!</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Terima kasih atas pengaduan Anda. Kami akan segera menindaklanjuti.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Nama Lengkap
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Nama Anda"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="contact" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Kontak (Email/WhatsApp)
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          type="text"
                          id="contact"
                          name="contact"
                          value={formData.contact}
                          onChange={handleInputChange}
                          placeholder="Email atau nomor WhatsApp"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Isi Pengaduan
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Jelaskan masalah atau saran Anda..."
                        rows={6}
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2"></div>
                          Mengirim...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Send className="h-4 w-4 mr-2" />
                          Kirim Pengaduan
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </motion.div>
          
          {/* Sidebar */}
          <motion.div 
            className="space-y-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {/* Contact Info */}
            <motion.div variants={fadeInUp}>
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                <div className="flex items-center mb-4">
                  <AlertTriangle className="h-6 w-6 text-blue-600 mr-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Kontak Darurat</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Phone className="h-4 w-4 mr-2 text-green-600" />
                    <span>Kantor Desa: (031) 123456</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Mail className="h-4 w-4 mr-2 text-green-600" />
                    <span>Email: info@desalongkek.id</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <MapPin className="h-4 w-4 mr-2 text-green-600" />
                    <span>Alamat: Jl. Raya Galis No. 100, Desa Longkek</span>
                  </div>
                </div>
              </Card>
            </motion.div>
            
            {/* Layanan Unggulan */}
            <motion.div variants={fadeInUp}>
              <Card className="p-6">
                <div className="flex items-center mb-4">
                  <Home className="h-6 w-6 text-green-600 mr-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Layanan Unggulan</h3>
                </div>
                
                <div className="space-y-3">
                  {layananUnggulan.map((layanan) => (
                    <Link 
                      key={layanan.id} 
                      href={layanan.href}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-lg p-2 mr-3">
                        <layanan.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm">{layanan.title}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{layanan.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>
            </motion.div>
            
            {/* Status Pengaduan */}
            <motion.div variants={fadeInUp}>
              <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20">
                <div className="flex items-center mb-4">
                  <AlertTriangle className="h-6 w-6 text-amber-600 mr-2" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Status Pengaduan</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Belum Ditangani</span>
                    <span className="font-medium">7</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Sedang Ditangani</span>
                    <span className="font-medium">5</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Selesai</span>
                    <span className="font-medium">98</span>
                  </div>

                  <div className="pt-3">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "88%" }}></div>
                    </div>
                    <p className="text-xs text-center text-gray-600 dark:text-gray-400 mt-2">88% Pengaduan Ditangani</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Info Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Layanan Lainnya
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Temukan layanan-layanan lainnya yang tersedia untuk kemudahan masyarakat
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
            { icon: FileText, title: 'Surat Keterangan', description: 'Pembuatan surat keterangan berbagai keperluan' },
            { icon: Calendar, title: 'Agenda Desa', description: 'Informasi kegiatan dan acara desa' },
            { icon: MapPin, title: 'Peta Desa', description: 'Peta interaktif wilayah desa' },
            { icon: Home, title: 'UMKM', description: 'Etalase produk UMKM lokal' },
          ].map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
            >
              <Card className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-full p-3">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{service.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}