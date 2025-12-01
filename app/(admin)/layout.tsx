import { AdminSidebar } from "@/components/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminSidebar />
      <div className="h-screen flex">
        <div className="ml-64 flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  );
}