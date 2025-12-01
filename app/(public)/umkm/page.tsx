"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShoppingBag,
  Filter,
  Search,
  Star,
  Phone,
  MapPin,
  Heart,
  MessageCircle,
  Wallet,
  Home,
  Users,
  Package
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import OptimizedImage from "@/components/optimized-image";

export default function UMKMPage() {
  // Mock data for products
  const [products] = useState([
    {
      id: 1,
      name: "Sate Karang Madura",
      image: "/placeholder-umkm.svg",
      price: "Rp 25.000/porsi",
      seller: "Ibu Siti Aisyah",
      phone: "0812-3456-1234",
      address: "RT 02 RW 01 Desa Longkek",
      rating: 4.8,
      category: "makanan",
      description: "Sate khas Madura dengan bumbu kacang spesial",
      sold: 240
    },
    {
      id: 2,
      name: "Rujak Cingur Khas Bangkalan",
      image: "/placeholder-umkm.svg",
      price: "Rp 15.000/porsi",
      seller: "Pak Rahman",
      phone: "0812-3456-1235",
      address: "RT 03 RW 02 Desa Longkek",
      rating: 4.9,
      category: "makanan",
      description: "Rujak cingur original khas Bangkalan rasa autentik",
      sold: 187
    },
    {
      id: 3,
      name: "Keripik Tempe Koya",
      image: "/placeholder-umkm.svg",
      price: "Rp 8.000/paket",
      seller: "Ibu Laila",
      phone: "0812-3456-1236",
      address: "RT 01 RW 03 Desa Longkek",
      rating: 4.7,
      category: "makanan",
      description: "Keripik tempe kriuk dengan bumbu koya gurih",
      sold: 320
    },
    {
      id: 4,
      name: "Anyaman Pandan Wangi",
      image: "/placeholder-umkm.svg",
      price: "Rp 75.000",
      seller: "Ibu Marni",
      phone: "0812-3456-1237",
      address: "RT 04 RW 01 Desa Longkek",
      rating: 4.9,
      category: "kerajinan",
      description: "Keranjang anyaman pandan wangi khas Madura",
      sold: 56
    },
    {
      id: 5,
      name: "Kuliner Malam Longkek",
      image: "/placeholder-umkm.svg",
      price: "Rp 35.000/paket",
      seller: "Pak Junaedi",
      phone: "0812-3456-1238",
      address: "RT 02 RW 04 Desa Longkek",
      rating: 4.6,
      category: "jasa",
      description: "Warung makan malam dengan menu khas Madura",
      sold: 154
    },
    {
      id: 6,
      name: "Madu Hutan Madura",
      image: "/placeholder-umkm.svg",
      price: "Rp 120.000",
      seller: "Pak Samsul",
      phone: "0812-3456-1239",
      address: "RT 01 RW 02 Desa Longkek",
      rating: 4.9,
      category: "makanan",
      description: "Madu asli hutan Madura murni tanpa campuran",
      sold: 142
    }
  ]);

  const categories = [
    { id: "all", name: "Semua" },
    { id: "makanan", name: "Makanan" },
    { id: "kerajinan", name: "Kerajinan" },
    { id: "jasa", name: "Jasa" }
  ];

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("terbaru"); // terbaru, termurah, termahal, terlaris

  // Filter products based on category and search query
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.seller.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products based on sortBy selection
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "termurah") {
      return parseFloat(a.price.replace(/[^\d]/g, '')) - parseFloat(b.price.replace(/[^\d]/g, ''));
    } else if (sortBy === "termahal") {
      return parseFloat(b.price.replace(/[^\d]/g, '')) - parseFloat(a.price.replace(/[^\d]/g, ''));
    } else if (sortBy === "terlaris") {
      return b.sold - a.sold;
    }
    // Default: terbaru (by ID)
    return b.id - a.id;
  });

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
              UMKM Desa Longkek
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Etalase produk UMKM lokal Desa Longkek - dukung ekonomi desa dengan berbelanja di tempat asli
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 sm:px-6 py-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Cari produk atau penjual..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Sort */}
            <select
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="terbaru">Terbaru</option>
              <option value="termurah">Harga Terendah</option>
              <option value="termahal">Harga Tertinggi</option>
              <option value="terlaris">Terlaris</option>
            </select>
          </div>
          
          {/* Category Filters */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {sortedProducts.map((product) => (
            <motion.div 
              key={product.id}
              variants={fadeInUp}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="relative" suppressHydrationWarning>
                <OptimizedImage
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <button className="absolute top-3 right-3 bg-white dark:bg-gray-900 rounded-full p-2 shadow-md">
                  <Heart className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{product.name}</h3>
                  <div className="flex items-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded-full">
                    <Star className="h-4 w-4 mr-1" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">Oleh: {product.seller}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {product.address}
                </p>
                
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-green-600 dark:text-green-400">{product.price}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{product.sold} terjual</span>
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1" variant="outline">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat
                  </Button>
                  <Button className="flex-1" asChild>
                    <Link href={`https://wa.me/${product.phone.replace(/-/g, '')}`}>
                      <Phone className="h-4 w-4 mr-2" />
                      WA
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Card className="p-6 text-center bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30">
            <div className="flex justify-center mb-4">
              <ShoppingBag className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">85</h3>
            <p className="text-gray-600 dark:text-gray-300">UMKM Terdaftar</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30">
            <div className="flex justify-center mb-4">
              <Package className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">420</h3>
            <p className="text-gray-600 dark:text-gray-300">Produk Tersedia</p>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-r from-cyan-100 to-green-100 dark:from-cyan-900/30 dark:to-green-900/30">
            <div className="flex justify-center mb-4">
              <Users className="h-8 w-8 text-cyan-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">3.500</h3>
            <p className="text-gray-600 dark:text-gray-300">Warga Terverifikasi</p>
          </Card>
        </motion.div>
      </div>

      {/* Call to Action */}
      <div className="container mx-auto px-4 sm:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-center text-white"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ingin Jual Produkmu Juga?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Daftarkan UMKM-mu di website desa dan jangkau pelanggan lebih luas
          </p>
          <Button className="bg-white text-green-600 hover:bg-gray-100">
            <Home className="h-4 w-4 mr-2" />
            Daftar UMKM
          </Button>
        </motion.div>
      </div>
    </div>
  );
}