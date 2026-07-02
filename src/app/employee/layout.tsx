"use client";

import { EmployeeSidebar } from "@/components/layout/employee-sidebar";
import { RoleGuard } from "@/components/auth/role-guard";
import { cn } from "@/lib/utils";

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="employee">
      <div className="min-h-screen bg-[#F8FAFC]">
        <EmployeeSidebar />
        <div className={cn("transition-[margin] duration-200 ml-64 max-md:ml-[72px]")}>
          {children}
        </div>
      </div>
    </RoleGuard>
  );
}
