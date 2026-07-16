"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7f3f4] text-[#181215] lg:flex">
      <AdminSidebar
        mobileOpen={mobileOpen}
        collapsed={collapsed}
        onCloseMobile={() => setMobileOpen(false)}
        onToggleCollapsed={() => setCollapsed((value) => !value)}
      />
      <div className="min-w-0 flex-1">
        <AdminTopbar onOpenSidebar={() => setMobileOpen(true)} />
        <main className="min-h-[calc(100vh-5rem)] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
