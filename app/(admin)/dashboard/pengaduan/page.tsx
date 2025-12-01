"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MessageCircle,
  Search,
  Filter,
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  CheckCircle,
  Circle,
  XCircle,
  MessageSquare,
  Archive
} from "lucide-react";
import Link from "next/link";

// Mock data for complaints
const initialComplaints = [
  { id: 1, senderName: "Budi Santoso", message: "Jalan rusak di RT 02 RW 01, banyak lubang besar yang membahayakan pengendara", contactInfo: "0812-3456-7890", status: "pending", createdAt: "2025-11-18T08:30:00" },
  { id: 2, senderName: "Siti Aminah", message: "Permohonan surat keterangan domisili untuk keperluan administrasi kerja", contactInfo: "siti@email.com", status: "process", createdAt: "2025-11-18T10:15:00" },
  { id: 3, senderName: "Ahmad Joko", message: "Lampu jalan di depan masjid mati sejak 3 hari lalu", contactInfo: "0812-3456-7892", status: "done", createdAt: "2025-11-17T14:20:00" },
  { id: 4, senderName: "Dewi Lestari", message: "Permintaan pembuatan surat keterangan usaha untuk perizinan", contactInfo: "dewi@email.com", status: "pending", createdAt: "2025-11-17T16:45:00" },
  { id: 5, senderName: "Agus Prasetyo", message: "Permohonan surat keterangan tidak mampu untuk keperluan sekolah anak", contactInfo: "0812-3456-7894", status: "process", createdAt: "2025-11-16T09:30:00" },
  { id: 6, senderName: "Rina Kartika", message: "Laporan kebocoran air PDAM di jalan utama desa", contactInfo: "rina@email.com", status: "done", createdAt: "2025-11-16T11:20:00" },
];

export default function ComplaintManagementPage() {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);

  const filteredComplaints = complaints.filter(item => {
    const matchesSearch = item.senderName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.contactInfo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id: number, newStatus: string) => {
    setComplaints(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200";
      case "process": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200";
      case "done": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Circle className="h-4 w-4 mr-1" />;
      case "process": return <Clock className="h-4 w-4 mr-1" />;
      case "done": return <CheckCircle className="h-4 w-4 mr-1" />;
      default: return <Circle className="h-4 w-4 mr-1" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manajemen Pengaduan</h1>
          <p className="text-gray-600 dark:text-gray-400">Kelola semua pengaduan warga dari masyarakat</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white dark:bg-gray-800 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Ringkasan</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Total Pengaduan</span>
                  <span className="font-medium">{complaints.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Belum Ditangani</span>
                  <span className="font-medium text-yellow-600 dark:text-yellow-400">
                    {complaints.filter(c => c.status === 'pending').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Sedang Ditangani</span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    {complaints.filter(c => c.status === 'process').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Selesai</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {complaints.filter(c => c.status === 'done').length}
                  </span>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ 
                      width: `${(complaints.filter(c => c.status === 'done').length / complaints.length) * 100 || 0}%` 
                    }}
                  ></div>
                </div>
                <p className="text-xs text-center text-gray-600 dark:text-gray-400 mt-2">
                  {(complaints.filter(c => c.status === 'done').length / complaints.length * 100 || 0).toFixed(0)}% Ditangani
                </p>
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
                    placeholder="Cari pengirim, pesan, atau kontak..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex gap-2">
                  <select
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option value="all">Semua Status</option>
                    <option value="pending">Belum Ditangani</option>
                    <option value="process">Sedang Ditangani</option>
                    <option value="done">Selesai</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Complaints List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Daftar Pengaduan</h2>
              
              {filteredComplaints.length === 0 ? (
                <Card className="p-8 text-center bg-white dark:bg-gray-800">
                  <MessageSquare className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Tidak ada pengaduan</h3>
                  <p className="text-gray-600 dark:text-gray-400">Belum ada pengaduan yang masuk hari ini.</p>
                </Card>
              ) : (
                filteredComplaints.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center">
                        <span className={`flex items-center text-xs px-2 py-1 rounded-full ${getStatusColor(item.status)}`}>
                          {getStatusIcon(item.status)}
                          {item.status === 'pending' ? 'Belum Ditangani' : 
                           item.status === 'process' ? 'Sedang Ditangani' : 'Selesai'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(item.createdAt)}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.senderName}</h3>
                    
                    <div className="text-gray-700 dark:text-gray-300 mb-4">
                      {item.message}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Phone className="h-4 w-4 mr-2" />
                        <span>{item.contactInfo}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <User className="h-4 w-4 mr-2" />
                        <span>ID: #{item.id.toString().padStart(4, '0')}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {item.status !== 'done' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleStatusChange(item.id, 'process')}
                          disabled={item.status === 'process'}
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          Proses
                        </Button>
                      )}
                      
                      {item.status !== 'done' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-green-600 dark:text-green-400 border-green-600 dark:border-green-400"
                          onClick={() => handleStatusChange(item.id, 'done')}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Selesai
                        </Button>
                      )}
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => navigator.clipboard.writeText(item.message)}
                      >
                        <span>Salin</span>
                      </Button>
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