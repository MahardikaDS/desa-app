"use client";

import { Home, Newspaper, ShoppingBag, MessageCircle, Settings, BarChart3, FileText, Users, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AdminSidebar() {
  const pathname = usePathname();
  
  const menuItems = [
    { icon: BarChart3, label: "Dashboard", href: "/dashboard" },
    { icon: Newspaper, label: "Manajemen Berita", href: "/dashboard/berita" },
    { icon: ShoppingBag, label: "Manajemen UMKM", href: "/dashboard/umkm" },
    { icon: Users, label: "Manajemen Struktur", href: "/dashboard/struktur" },
    { icon: MessageCircle, label: "Manajemen Pengaduan", href: "/dashboard/pengaduan" },
    { icon: Settings, label: "Manajemen AI", href: "/dashboard/ai" },
    { icon: Settings, label: "Pengaturan", href: "/dashboard/settings" },
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen flex-shrink-0 flex flex-col fixed top-0 left-0 z-10">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <Globe className="h-8 w-8 text-green-600" />
          <span className="font-bold text-xl bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            DesaLongkek.id
          </span>
        </div>
      </div>

      <nav className="p-4 flex-1 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href}>
                <Button
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={`w-full justify-start ${
                    pathname === item.href
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                      : ""
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
        <Link href="/">
          <Button variant="outline" className="w-full">
            <Home className="h-4 w-4 mr-2" />
            Kembali ke Beranda
          </Button>
        </Link>
      </div>
    </div>
  );
}