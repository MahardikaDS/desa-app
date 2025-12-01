"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users,
  ShoppingBag,
  MessageCircle,
  Newspaper,
  Eye,
  TrendingUp,
  Calendar,
  FileText,
  BarChart3,
  Bell,
  Settings,
  User,
  Mail,
  Phone,
  MapPin,
  Home,
  Globe
} from "lucide-react";
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import Link from "next/link";

// Mock data for the dashboard
const stats = [
  { title: "Pengunjung", value: "1,245", change: "+12%", icon: Eye, color: "text-blue-600" },
  { title: "Pengaduan Baru", value: "24", change: "+3", icon: MessageCircle, color: "text-orange-600" },
  { title: "UMKM Aktif", value: "156", change: "+8", icon: ShoppingBag, color: "text-green-600" },
  { title: "Pejabat Desa", value: "8", change: "0", icon: Users, color: "text-red-600" },
];

const recentComplaints = [
  { id: 1, sender: "Budi Santoso", message: "Jalan rusak di RT 02", status: "pending", date: "2025-11-18" },
  { id: 2, sender: "Siti Aminah", message: "Permohonan surat keterangan", status: "process", date: "2025-11-18" },
  { id: 3, sender: "Ahmad Joko", message: "Lampu jalan mati", status: "done", date: "2025-11-17" },
  { id: 4, sender: "Dewi Lestari", message: "Permintaan pembuatan surat", status: "pending", date: "2025-11-17" },
];

const recentProducts = [
  { id: 1, name: "Kerajinan Anyaman Pandan", seller: "Ibu Siti", category: "Kerajinan", date: "2025-11-18" },
  { id: 2, name: "Kue Lumpur Enak", seller: "Pak Ahmad", category: "Makanan", date: "2025-11-17" },
  { id: 3, name: "Madu Asli Hutan", seller: "Mas Joko", category: "Makanan", date: "2025-11-16" },
];

const chartData = [
  { name: 'Jan', visitors: 1200, complaints: 24 },
  { name: 'Feb', visitors: 1900, complaints: 18 },
  { name: 'Mar', visitors: 1500, complaints: 28 },
  { name: 'Apr', visitors: 1800, complaints: 19 },
  { name: 'May', visitors: 2200, complaints: 22 },
  { name: 'Jun', visitors: 2500, complaints: 15 },
  { name: 'Jul', visitors: 2100, complaints: 27 },
  { name: 'Agu', visitors: 2800, complaints: 20 },
  { name: 'Sep', visitors: 2400, complaints: 25 },
  { name: 'Okt', visitors: 3100, complaints: 18 },
  { name: 'Nov', visitors: 3500, complaints: 24 },
  { name: 'Des', visitors: 3800, complaints: 21 },
];

const adminMenu = [
  { id: 1, title: "Dashboard", icon: BarChart3, href: "/admin/dashboard", description: "Ringkasan data desa" },
  { id: 2, title: "Manajemen Berita", icon: Newspaper, href: "/admin/dashboard/berita", description: "Tambah/Edit/Hapus berita" },
  { id: 3, title: "Manajemen UMKM", icon: ShoppingBag, href: "/admin/dashboard/umkm", description: "Kelola produk UMKM" },
  { id: 4, title: "Manajemen Struktur", icon: Users, href: "/admin/dashboard/struktur", description: "Kelola struktur pemerintahan" },
  { id: 5, title: "Manajemen Pengaduan", icon: MessageCircle, href: "/admin/dashboard/pengaduan", description: "Kelola pengaduan warga" },
  { id: 6, title: "Manajemen AI", icon: Settings, href: "/admin/dashboard/ai", description: "Update konteks AI" },
  { id: 7, title: "Pengaturan", icon: Settings, href: "/admin/dashboard/settings", description: "Pengaturan website" },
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

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-green-600" />
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                12 Notifikasi
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium">Admin Desa</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div 
            className="lg:col-span-1"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Card className="p-6 bg-white dark:bg-gray-800 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Menu Admin</h2>
              <div className="space-y-2">
                {adminMenu.map((item) => (
                  <Link 
                    key={item.id} 
                    href={item.href}
                    className="flex items-center p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-lg p-2 mr-3">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{item.title}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            className="lg:col-span-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="p-6 bg-white dark:bg-gray-800">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        <p className="text-xs text-green-600 mt-1">{stat.change} dari bulan lalu</p>
                      </div>
                      <div className={`bg-green-100 dark:bg-green-900/30 p-3 rounded-lg ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <Card className="p-6 bg-white dark:bg-gray-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Statistik Pengunjung</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Area type="monotone" dataKey="visitors" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card className="p-6 bg-white dark:bg-gray-800">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pengaduan Bulanan</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Bar dataKey="complaints" fill="#f97316" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Complaints */}
              <motion.div variants={fadeInUp}>
                <Card className="p-6 bg-white dark:bg-gray-800">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Pengaduan Terbaru</h3>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/admin/dashboard/pengaduan">Lihat Semua</Link>
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {recentComplaints.map((complaint) => (
                      <div key={complaint.id} className="flex items-start justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{complaint.sender}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300 truncate max-w-[200px]">{complaint.message}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{complaint.date}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          complaint.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200' :
                          complaint.status === 'process' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' :
                          'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                        }`}>
                          {complaint.status === 'pending' ? 'Pending' : complaint.status === 'process' ? 'Diproses' : 'Selesai'}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>

              {/* Recent Products */}
              <motion.div variants={fadeInUp}>
                <Card className="p-6 bg-white dark:bg-gray-800">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Produk Baru</h3>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/admin/dashboard/umkm">Lihat Semua</Link>
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {recentProducts.map((product) => (
                      <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Oleh: {product.seller}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{product.date}</p>
                        </div>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200 rounded-full text-xs">
                          {product.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}