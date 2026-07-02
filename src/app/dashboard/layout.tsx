"use client";

import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { RoleGuard } from "@/components/auth/role-guard";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="customer">
      <div className="min-h-screen bg-[#F8FAFC]">
        <DashboardSidebar />
        <div className={cn("transition-[margin] duration-200 ml-64 max-md:ml-[72px]")}>
          {children}
        </div>
      </div>
    </RoleGuard>
  );
}
