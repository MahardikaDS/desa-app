"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Newspaper,
  Plus,
  Search,
  Edit,
  Trash2,
  Filter,
  Calendar,
  Volume2,
  CalendarDays
} from "lucide-react";
import Link from "next/link";

// Mock data for news
const initialNews = [
  { id: 1, title: "Pembangunan Fasilitas Umum Desa", excerpt: "Pembangunan jalan dan drainase selesai sesuai jadwal", date: "2025-11-15", category: "berita", published: true, image: "/placeholder-news.jpg" },
  { id: 2, title: "Pelatihan Kewirausahaan untuk Pemuda Desa", excerpt: "Pelatihan kewirausahaan untuk meningkatkan UMKM", date: "2025-11-10", category: "berita", published: true, image: "/placeholder-news.jpg" },
  { id: 3, title: "Pengumuman: Jadwal Pemadaman Listrik Sementara", excerpt: "Pemadaman listrik akan dilakukan pada tanggal 20 November 2025", date: "2025-11-18", category: "pengumuman", published: true, image: "/placeholder-news.jpg" },
  { id: 4, title: "Agenda: Musyawarah Desa Bulan Ini", excerpt: "Musyawarah Desa akan diselenggarakan tanggal 25 November 2025", date: "2025-11-17", category: "agenda", published: true, image: "/placeholder-news.jpg" },
  { id: 5, title: "Draft - Kegiatan Bakti Sosial Menjelang Lebaran", excerpt: "Bakti sosial digelar oleh Karang Taruna", date: "2025-11-02", category: "berita", published: false, image: "/placeholder-news.jpg" },
];

export default function NewsManagementPage() {
  const [news, setNews] = useState(initialNews);
  const [isCreating, setIsCreating] = useState(false);
  const [currentNews, setCurrentNews] = useState({
    id: 0,
    title: "",
    content: "",
    excerpt: "",
    category: "berita",
    published: true,
    date: new Date().toISOString().split('T')[0],
    image: ""
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentNews(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (category: string) => {
    setCurrentNews(prev => ({ ...prev, category }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (currentNews.id) {
      // Update existing news
      setNews(prev =>
        prev.map(item => item.id === currentNews.id ? { ...currentNews } as any : item)
      );
    } else {
      // Add new news
      const newNews = {
        ...currentNews,
        id: news.length + 1,
        image: currentNews.image || "/placeholder-news.jpg" // Use placeholder if no image provided
      };
      setNews(prev => [newNews as any, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (item: any) => {
    setCurrentNews(item);
    setIsCreating(true);
  };

  const handleDelete = (id: number) => {
    setNews(prev => prev.filter(item => item.id !== id));
  };

  const resetForm = () => {
    setCurrentNews({
      id: 0,
      title: "",
      content: "",
      excerpt: "",
      category: "berita",
      published: true,
      date: new Date().toISOString().split('T')[0],
      image: ""
    });
    setIsCreating(false);
  };

  const categoryOptions = [
    { value: "berita", label: "Berita", icon: Newspaper },
    { value: "pengumuman", label: "Pengumuman", icon: Volume2 },
    { value: "agenda", label: "Agenda", icon: CalendarDays },
  ];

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
      case "berita": return Newspaper;
      case "pengumuman": return Volume2;
      case "agenda": return CalendarDays;
      default: return Newspaper;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manajemen Berita</h1>
          <p className="text-gray-600 dark:text-gray-400">Tambah, edit, atau hapus berita dan pengumuman desa</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white dark:bg-gray-800 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Aksi Cepat</h2>
              
              <Button 
                className="w-full mb-4 bg-green-600 hover:bg-green-700"
                onClick={() => setIsCreating(true)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Tambah Berita
              </Button>
              
              <div className="mt-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">Statistik</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Total Berita</span>
                    <span className="font-medium">{news.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Berita Aktif</span>
                    <span className="font-medium">{news.filter(n => n.published).length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Pengumuman</span>
                    <span className="font-medium">{news.filter(n => n.category === 'pengumuman').length}</span>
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
                    placeholder="Cari berita..."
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
                    <option value="berita">Berita</option>
                    <option value="pengumuman">Pengumuman</option>
                    <option value="agenda">Agenda</option>
                  </select>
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
                      {currentNews.id ? 'Edit Berita' : 'Tambah Berita Baru'}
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
                          value={currentNews.title}
                          onChange={handleInputChange}
                          placeholder="Masukkan judul berita"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Isi
                        </label>
                        <Textarea
                          name="content"
                          value={currentNews.content}
                          onChange={handleInputChange}
                          placeholder="Masukkan isi berita"
                          rows={6}
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Ringkasan
                        </label>
                        <Textarea
                          name="excerpt"
                          value={currentNews.excerpt}
                          onChange={handleInputChange}
                          placeholder="Masukkan ringkasan berita"
                          rows={3}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Gambar
                        </label>
                        <div className="flex items-center gap-4">
                          {currentNews.image && (
                            <div className="relative w-32 h-20">
                              <img
                                src={currentNews.image}
                                alt="Preview"
                                className="w-full h-full object-cover rounded-lg border"
                              />
                            </div>
                          )}
                          <div className="flex-1">
                            <Input
                              name="image"
                              value={currentNews.image}
                              onChange={handleInputChange}
                              placeholder="URL Gambar atau Unggah Gambar"
                              className="mb-2"
                            />
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  const file = e.target.files[0];
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    setCurrentNews(prev => ({ ...prev, image: reader.result as string }));
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Tanggal
                          </label>
                          <Input
                            type="date"
                            name="date"
                            value={currentNews.date}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Kategori
                          </label>
                          <div className="flex gap-2">
                            {categoryOptions.map((option) => {
                              const Icon = option.icon;
                              return (
                                <button
                                  key={option.value}
                                  type="button"
                                  className={`flex-1 flex items-center justify-center p-3 rounded-lg border ${
                                    currentNews.category === option.value
                                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                                      : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                                  }`}
                                  onClick={() => handleCategoryChange(option.value)}
                                >
                                  <Icon className="h-4 w-4 mr-2" />
                                  {option.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="published"
                          name="published"
                          checked={currentNews.published}
                          onChange={(e) => setCurrentNews(prev => ({ ...prev, published: e.target.checked }))}
                          className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                        />
                        <label htmlFor="published" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                          Publikasikan
                        </label>
                      </div>
                      
                      <div className="flex justify-end gap-2">
                        <Button type="submit" className="bg-green-600 hover:bg-green-700">
                          {currentNews.id ? 'Update Berita' : 'Simpan Berita'}
                        </Button>
                      </div>
                    </div>
                  </form>
                </Card>
              </motion.div>
            )}

            {/* News List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Daftar Berita</h2>
              
              {filteredNews.length === 0 ? (
                <Card className="p-8 text-center bg-white dark:bg-gray-800">
                  <Newspaper className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Belum ada berita</h3>
                  <p className="text-gray-600 dark:text-gray-400">Mulai tambahkan berita atau pengumuman untuk desa Anda.</p>
                  <Button className="mt-4 bg-green-600 hover:bg-green-700" onClick={() => setIsCreating(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Berita
                  </Button>
                </Card>
              ) : (
                filteredNews.map((item) => {
                  const Icon = getIcon(item.category);
                  return (
                    <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                      <div className="flex">
                        {item.image && (
                          <div className="w-24 h-24 mr-4 flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover rounded-lg border"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${getBadgeColor(item.category)}`}>
                              <div className="flex items-center">
                                <Icon className="h-4 w-4 mr-1" />
                                {item.category}
                              </div>
                            </span>
                            {item.published ? (
                              <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200 px-2 py-1 rounded-full">
                                Aktif
                              </span>
                            ) : (
                              <span className="text-xs bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
                                Draft
                              </span>
                            )}
                          </div>

                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 mb-2">{item.excerpt}</p>

                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{item.date}</span>
                          </div>
                        </div>

                        <div className="flex gap-2 ml-4">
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
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}