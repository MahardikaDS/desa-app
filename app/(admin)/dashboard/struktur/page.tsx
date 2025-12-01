"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Filter,
  Phone,
  Building2
} from "lucide-react";
import Link from "next/link";

// Mock data for government structure
const initialStructure = [
  { id: 1, position: "Kepala Desa", name: "Bapak Achmad Suyuti", contact: "0812-3456-1234", nip: "1234567890123456", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Krajan, RT 01/RW 02" },
  { id: 2, position: "Sekretaris Desa", name: "Ibu Sri Handayani", contact: "0812-3456-1235", nip: "1234567890123457", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Timur, RT 02/RW 01" },
  { id: 3, position: "Kaur Keuangan", name: "Bapak Muhammad Rizal", contact: "0812-3456-1236", nip: "1234567890123458", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Barat, RT 01/RW 01" },
  { id: 4, position: "Kaur Umum", name: "Ibu Ratna Sari", contact: "0812-3456-1237", nip: "1234567890123459", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Selatan, RT 03/RW 02" },
  { id: 5, position: "Kaur Pemerintahan", name: "Bapak Agus Salim", contact: "0812-3456-1238", nip: "1234567890123460", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Utara, RT 02/RW 03" },
  { id: 6, position: "Kasi Pelayanan", name: "Ibu Fitri Lestari", contact: "0812-3456-1239", nip: "1234567890123461", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Tengah, RT 01/RW 03" },
  { id: 7, position: "Kasi Kesejahteraan", name: "Bapak Joko Widodo", contact: "0812-3456-1240", nip: "1234567890123462", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Tenggara, RT 03/RW 01" },
  { id: 8, position: "Kasi Pemberdayaan", name: "Ibu Dewi Kartika", contact: "0812-3456-1241", nip: "1234567890123463", image: "/placeholder-profile.jpg", period: "2020-2027", address: "Dusun Barat Daya, RT 02/RW 02" },
];

export default function GovernmentStructureManagementPage() {
  const [structure, setStructure] = useState(initialStructure);
  const [isCreating, setIsCreating] = useState(false);
  const [currentMember, setCurrentMember] = useState({
    id: 0,
    position: "",
    name: "",
    contact: "",
    nip: "",
    image: "/placeholder-profile.jpg",
    period: "",
    address: ""
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPosition, setFilterPosition] = useState("all");

  const filteredStructure = structure.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPosition = filterPosition === "all" || item.position.toLowerCase().includes(filterPosition.toLowerCase());
    return matchesSearch && matchesPosition;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentMember(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (currentMember.id) {
      // Update existing member
      setStructure(prev =>
        prev.map(item => item.id === currentMember.id ? currentMember : item)
      );
    } else {
      // Add new member
      const newMember = {
        ...currentMember,
        id: structure.length + 1
      };
      setStructure(prev => [newMember as any, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (item: any) => {
    setCurrentMember(item);
    setIsCreating(true);
  };

  const handleDelete = (id: number) => {
    setStructure(prev => prev.filter(item => item.id !== id));
  };

  const resetForm = () => {
    setCurrentMember({
      id: 0,
      position: "",
      name: "",
      contact: "",
      nip: "",
      image: "/placeholder-profile.jpg",
      period: "",
      address: ""
    });
    setIsCreating(false);
  };

  const positionOptions = [
    { value: "kepala-desa", label: "Kepala Desa" },
    { value: "sekretaris-desa", label: "Sekretaris Desa" },
    { value: "kaur-keuangan", label: "Kaur Keuangan" },
    { value: "kaur-umum", label: "Kaur Umum" },
    { value: "kaur-pemerintahan", label: "Kaur Pemerintahan" },
    { value: "kasi-pelayanan", label: "Kasi Pelayanan" },
    { value: "kasi-kesejahteraan", label: "Kasi Kesejahteraan" },
    { value: "kasi-pemberdayaan", label: "Kasi Pemberdayaan" },
  ];

  const getBadgeColor = (position: string) => {
    if (position.toLowerCase().includes("kepala")) return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200";
    if (position.toLowerCase().includes("sekretaris")) return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
    if (position.toLowerCase().includes("kaur")) return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200";
    if (position.toLowerCase().includes("kasi")) return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
    return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manajemen Struktur Pemerintahan</h1>
          <p className="text-gray-600 dark:text-gray-400">Tambah, edit, atau hapus data pejabat pemerintahan desa</p>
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
                Tambah Pejabat
              </Button>

              <div className="mt-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">Statistik</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Total Pejabat</span>
                    <span className="font-medium">{structure.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Kepala Desa</span>
                    <span className="font-medium">{structure.filter(s => s.position.toLowerCase().includes('kepala')).length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Kaur</span>
                    <span className="font-medium">{structure.filter(s => s.position.toLowerCase().includes('kaur')).length}</span>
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
                    placeholder="Cari pejabat atau jabatan..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="flex gap-2">
                  <select
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                    value={filterPosition}
                    onChange={(e) => setFilterPosition(e.target.value)}
                  >
                    <option value="all">Semua Jabatan</option>
                    <option value="kepala">Kepala Desa</option>
                    <option value="sekretaris">Sekretaris</option>
                    <option value="kaur">Kaur</option>
                    <option value="kasi">Kasi</option>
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
                      {currentMember.id ? 'Edit Pejabat' : 'Tambah Pejabat Baru'}
                    </h2>
                    <Button variant="outline" onClick={resetForm}>
                      Batal
                    </Button>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Jabatan
                        </label>
                        <select
                          name="position"
                          value={currentMember.position}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                          required
                        >
                          <option value="">Pilih Jabatan</option>
                          {positionOptions.map(option => (
                            <option key={option.value} value={option.label}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Nama Lengkap
                        </label>
                        <Input
                          name="name"
                          value={currentMember.name}
                          onChange={handleInputChange}
                          placeholder="Nama lengkap pejabat"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          NIP / Identitas
                        </label>
                        <Input
                          name="nip"
                          value={currentMember.nip}
                          onChange={handleInputChange}
                          placeholder="Nomor Induk Pegawai atau Identitas"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Nomor Kontak
                        </label>
                        <Input
                          name="contact"
                          value={currentMember.contact}
                          onChange={handleInputChange}
                          placeholder="Nomor HP atau WhatsApp"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Masa Jabatan
                        </label>
                        <Input
                          name="period"
                          value={currentMember.period}
                          onChange={handleInputChange}
                          placeholder="Masa jabatan (contoh: 2020-2027)"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Alamat
                        </label>
                        <Input
                          name="address"
                          value={currentMember.address}
                          onChange={handleInputChange}
                          placeholder="Alamat lengkap pejabat"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Foto Profil
                        </label>
                        <div className="flex items-center gap-4">
                          {currentMember.image && (
                            <div className="relative w-32 h-32">
                              <img 
                                src={currentMember.image} 
                                alt="Preview" 
                                className="w-full h-full object-cover rounded-lg border"
                              />
                            </div>
                          )}
                          <div className="flex-1">
                            <Input
                              name="image"
                              value={currentMember.image}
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
                                    setCurrentMember(prev => ({ ...prev, image: reader.result as string }));
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2">
                        <Button type="submit" className="bg-green-600 hover:bg-green-700">
                          {currentMember.id ? 'Update Pejabat' : 'Simpan Pejabat'}
                        </Button>
                      </div>
                    </div>
                  </form>
                </Card>
              </motion.div>
            )}

            {/* Structure List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Daftar Struktur Pemerintahan</h2>

              {filteredStructure.length === 0 ? (
                <Card className="p-8 text-center bg-white dark:bg-gray-800">
                  <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Belum ada struktur pemerintahan</h3>
                  <p className="text-gray-600 dark:text-gray-400">Mulai tambahkan data pejabat pemerintahan desa Anda.</p>
                  <Button className="mt-4 bg-green-600 hover:bg-green-700" onClick={() => setIsCreating(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Pejabat
                  </Button>
                </Card>
              ) : (
                filteredStructure.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex">
                      <div className="w-16 h-16 mr-4 flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover rounded-lg border"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${getBadgeColor(item.position)}`}>
                            {item.position}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{item.name}</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                            <Phone className="h-4 w-4 mr-1" />
                            <span>{item.contact}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                            <Building2 className="h-4 w-4 mr-1" />
                            <span>{item.nip}</span>
                          </div>
                        </div>
                        
                        <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {item.address} | Masa Jabatan: {item.period}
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
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}