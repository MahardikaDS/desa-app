"use client";

import { Moon, Sun, Menu, X, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function SiteHeader() {
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // --- 1. VERSI STATIC (Mencegah Hydration Mismatch saat loading awal) ---
  if (!isClient) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        {/* PERBAIKAN: Tambahkan 'mx-auto px-4 md:px-8' */}
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-green-600" />
            <Link href="/" className="font-bold text-xl">
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                DesaLongkek.id
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Beranda', 'Profil Desa', 'Berita', 'UMKM', 'Layanan', 'Tanya Desa'].map((item) => (
              <span key={item} className="font-medium text-muted-foreground">{item}</span>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
             <div className="h-9 w-9" /> {/* Placeholder button space */}
          </div>
        </div>
      </header>
    );
  }

  // --- 2. VERSI CLIENT (Dengan Animasi) ---
  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      suppressHydrationWarning
    >
      {/* PERBAIKAN: Tambahkan 'mx-auto px-4 md:px-8' disini juga */}
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">

        {/* Logo Section */}
        <motion.div
          className="flex items-center space-x-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          suppressHydrationWarning
        >
          <Globe className="h-8 w-8 text-green-600" />
          <Link href="/" className="font-bold text-xl hover:opacity-80 transition-opacity">
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              DesaLongkek.id
            </span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {[
            { name: 'Beranda', href: '/' },
            { name: 'Profil Desa', href: '/profil' },
            { name: 'Berita', href: '/berita' },
            { name: 'UMKM', href: '/umkm' },
            { name: 'Layanan', href: '/layanan' },
            { name: 'Tanya Desa', href: '/ai' },
          ].map((item) => (
            <motion.div key={item.name} whileHover={{ y: -2 }} suppressHydrationWarning>
              <Link
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-green-600 transition-colors"
              >
                {item.name}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            suppressHydrationWarning
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-500" />
              ) : (
                <Moon className="h-5 w-5 text-gray-700" />
              )}
            </Button>
          </motion.div>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden p-2 rounded-md hover:bg-accent"
            onClick={toggleMenu}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            suppressHydrationWarning
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-background"
            suppressHydrationWarning
          >
            {/* PERBAIKAN: Tambahkan padding container di mobile menu juga */}
            <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col space-y-4">
              {[
                { name: 'Beranda', href: '/' },
                { name: 'Profil Desa', href: '/profil' },
                { name: 'Berita', href: '/berita' },
                { name: 'UMKM', href: '/umkm' },
                { name: 'Layanan', href: '/layanan' },
                { name: 'Tanya Desa', href: '/ai' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium hover:text-green-600 transition-colors py-1"
                  onClick={() => setIsMenuOpen(false)} // Tutup menu saat diklik
                  suppressHydrationWarning
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}