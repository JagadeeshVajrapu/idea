"use client";

import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { RoleGuard } from "@/components/auth/role-guard";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="admin">
      <div className="min-h-screen bg-[#F8FAFC]">
        <AdminSidebar />
        <div className={cn("transition-[margin] duration-200 ml-64 max-md:ml-[72px]")}>
          {children}
        </div>
      </div>
    </RoleGuard>
  );
}
