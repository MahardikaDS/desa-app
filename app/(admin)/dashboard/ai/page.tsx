"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Settings,
  Plus,
  Search,
  Edit,
  Trash2,
  Filter,
  Brain,
  MessageCircle,
  BookOpen,
  FileText,
  Save
} from "lucide-react";
import Link from "next/link";

// Mock data for AI context
const initialContexts = [
  { id: 1, title: "Profil Desa", content: "Desa Longkek berdiri sejak 1945 dengan jumlah penduduk sekitar 3.500 jiwa. Terletak di Kecamatan Galis, Kabupaten Bangkalan. Motto desa adalah 'Rukun, Mandiri, dan Bermartabat'.", category: "profil", createdAt: "2025-11-01", lastUpdated: "2025-11-15" },
  { id: 2, title: "Struktur Pemerintahan", content: "Kepala Desa: Bapak Achmad Suyuti, Sekretaris Desa: Ibu Sri Handayani, Kaur Keuangan: Bapak Muhammad Rizal, Kaur Umum: Ibu Ratna Sari. Data selengkapnya dapat dikelola melalui halaman Manajemen Struktur di dashboard admin.", category: "pemerintahan", createdAt: "2025-11-02", lastUpdated: "2025-11-10" },
  { id: 3, title: "Syarat Pembuatan Surat", content: "1. Fotocopy KTP 2 lembar, 2. Fotocopy KK 2 lembar, 3. Surat pengantar RT/RW, 4. Biaya administrasi sesuai ketentuan desa.", category: "administrasi", createdAt: "2025-11-05", lastUpdated: "2025-11-12" },
  { id: 4, title: "Program UMKM", content: "Program pemberdayaan UMKM desa mencakup pelatihan kewirausahaan, akses permodalan, dan pemasaran produk lokal.", category: "ekonomi", createdAt: "2025-11-08", lastUpdated: "2025-11-18" },
];

export default function AIManagementPage() {
  const [contexts, setContexts] = useState(initialContexts);
  const [isCreating, setIsCreating] = useState(false);
  const [currentContext, setCurrentContext] = useState({
    id: 0,
    title: "",
    content: "",
    category: "profil",
    createdAt: new Date().toISOString().split('T')[0],
    lastUpdated: new Date().toISOString().split('T')[0]
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredContexts = contexts.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentContext(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentContext.id) {
      // Update existing context
      setContexts(prev => 
        prev.map(item => 
          item.id === currentContext.id 
            ? { ...currentContext, lastUpdated: new Date().toISOString().split('T')[0] } 
            : item
        )
      );
    } else {
      // Add new context
      const newContext = {
        ...currentContext,
        id: contexts.length + 1,
        createdAt: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setContexts(prev => [newContext as any, ...prev]);
    }
    
    resetForm();
  };

  const handleEdit = (item: any) => {
    setCurrentContext(item);
    setIsCreating(true);
  };

  const handleDelete = (id: number) => {
    setContexts(prev => prev.filter(item => item.id !== id));
  };

  const resetForm = () => {
    setCurrentContext({
      id: 0,
      title: "",
      content: "",
      category: "profil",
      createdAt: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0]
    });
    setIsCreating(false);
  };

  const categoryOptions = [
    { value: "profil", label: "Profil Desa", icon: BookOpen },
    { value: "pemerintahan", label: "Pemerintahan", icon: FileText },
    { value: "administrasi", label: "Administrasi", icon: FileText },
    { value: "ekonomi", label: "Ekonomi", icon: FileText },
  ];

  const getBadgeColor = (category: string) => {
    switch (category) {
      case "profil": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "pemerintahan": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      case "administrasi": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "ekonomi": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manajemen AI</h1>
          <p className="text-gray-600 dark:text-gray-400">Kelola konteks dan informasi untuk asisten AI desa</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white dark:bg-gray-800 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Petunjuk Penggunaan</h2>
              
              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <p>Informasi yang Anda masukkan akan digunakan oleh AI untuk menjawab pertanyaan warga.</p>
                <p>Pastikan konten akurat dan terbaru untuk memberikan informasi terbaik.</p>
                <p>Gunakan format yang mudah dipahami dan hindari jargon teknis.</p>
              </div>
              
              <div className="mt-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">Statistik</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Total Konteks</span>
                    <span className="font-medium">{contexts.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Kategori</span>
                    <span className="font-medium">{categoryOptions.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Terakhir Diperbarui</span>
                    <span className="font-medium">
                      {contexts.length > 0 
                        ? new Date(Math.max(...contexts.map(ctx => new Date(ctx.lastUpdated).getTime()))).toLocaleDateString('id-ID') 
                        : '-'}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filter and Search */}
            <Card className="p-6 bg-white dark:bg-gray-800 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Cari konteks AI..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex gap-2">
                  <select
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="all">Semua Kategori</option>
                    <option value="profil">Profil Desa</option>
                    <option value="pemerintahan">Pemerintahan</option>
                    <option value="administrasi">Administrasi</option>
                    <option value="ekonomi">Ekonomi</option>
                  </select>
                  
                  <Button 
                    variant="outline"
                    onClick={() => setIsCreating(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah
                  </Button>
                </div>
              </div>
            </Card>

            {/* Create/Edit Form */}
            {isCreating && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <Card className="p-6 bg-white dark:bg-gray-800">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {currentContext.id ? 'Edit Konteks AI' : 'Tambah Konteks AI Baru'}
                    </h2>
                    <Button variant="outline" onClick={resetForm}>
                      Batal
                    </Button>
                  </div>
                  
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Judul
                        </label>
                        <Input
                          name="title"
                          value={currentContext.title}
                          onChange={handleInputChange}
                          placeholder="Judul konteks AI"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Kategori
                        </label>
                        <select
                          name="category"
                          value={currentContext.category}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                          required
                        >
                          {categoryOptions.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Konten
                        </label>
                        <Textarea
                          name="content"
                          value={currentContext.content}
                          onChange={handleInputChange}
                          placeholder="Masukkan informasi yang akan digunakan oleh AI..."
                          rows={8}
                          required
                        />
                      </div>
                      
                      <div className="flex justify-end">
                        <Button type="submit" className="bg-green-600 hover:bg-green-700">
                          <Save className="h-4 w-4 mr-2" />
                          {currentContext.id ? 'Update Konteks' : 'Simpan Konteks'}
                        </Button>
                      </div>
                    </div>
                  </form>
                </Card>
              </motion.div>
            )}

            {/* Contexts List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Daftar Konteks AI</h2>
              
              {filteredContexts.length === 0 ? (
                <Card className="p-8 text-center bg-white dark:bg-gray-800">
                  <Brain className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Belum ada konteks AI</h3>
                  <p className="text-gray-600 dark:text-gray-400">Tambahkan informasi untuk membantu AI menjawab pertanyaan warga.</p>
                  <Button className="mt-4 bg-green-600 hover:bg-green-700" onClick={() => setIsCreating(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Konteks
                  </Button>
                </Card>
              ) : (
                filteredContexts.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center">
                        <span className={`text-xs px-2 py-1 rounded-full ${getBadgeColor(item.category)}`}>
                          {item.category}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Diperbarui: {new Date(item.lastUpdated).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                    
                    <div className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                      {item.content}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Dibuat: {new Date(item.createdAt).toLocaleDateString('id-ID')}
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEdit(item)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}