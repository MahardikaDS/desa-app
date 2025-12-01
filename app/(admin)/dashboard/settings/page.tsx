"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function AdminSettingsPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pengaturan Desa Longkek</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Kelola pengaturan umum untuk sistem informasi Desa Longkek
        </p>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Umum</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site-name">Nama Website</Label>
              <Input id="site-name" defaultValue="DesaLongkek.id" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="site-email">Email Kontak</Label>
              <Input id="site-email" defaultValue="info@desalongkek.id" />
            </div>
            <div className="flex items-center justify-between py-4">
              <div>
                <Label htmlFor="maintenance" className="text-base">
                  Mode Perawatan
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Nonaktifkan akses publik untuk perawatan
                </p>
              </div>
              <Switch id="maintenance" />
            </div>
          </CardContent>
        </Card>

        {/* User Management Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Manajemen Pengguna</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-4">
              <div>
                <Label htmlFor="user-reg" className="text-base">
                  Registrasi Pengguna
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Izinkan pengguna mendaftar akun baru
                </p>
              </div>
              <Switch id="user-reg" defaultChecked />
            </div>
            <div className="flex items-center justify-between py-4">
              <div>
                <Label htmlFor="email-verify" className="text-base">
                  Verifikasi Email
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Wajibkan verifikasi email saat pendaftaran
                </p>
              </div>
              <Switch id="email-verify" defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifikasi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-4">
              <div>
                <Label htmlFor="email-notif" className="text-base">
                  Notifikasi Email
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Kirim notifikasi melalui email
                </p>
              </div>
              <Switch id="email-notif" defaultChecked />
            </div>
            <div className="flex items-center justify-between py-4">
              <div>
                <Label htmlFor="push-notif" className="text-base">
                  Notifikasi Push
                </Label>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Kirim notifikasi push ke perangkat
                </p>
              </div>
              <Switch id="push-notif" defaultChecked />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button variant="default">Simpan Pengaturan</Button>
        </div>
      </div>
    </div>
  );
}