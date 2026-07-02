"use client";

import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { employees } from "@/lib/data/employees";

export default function AdminEmployeesPage() {
  return (
    <>
      <DashboardNavbar title="Employees" subtitle="Workforce available for assignment" />
      <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((emp, i) => (
          <FadeIn key={emp.id} delay={i * 0.05}>
            <Card className="border border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5 flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-[#1E3A5F]/10 text-[#1E3A5F] text-sm">
                    {emp.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[#0F172A] text-sm truncate">{emp.name}</h4>
                  <p className="text-xs text-[#64748B]">{emp.role}</p>
                  <p className="text-xs text-[#94A3B8]">{emp.phone}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs text-[#64748B]">{emp.location}</span>
                    <Badge variant="outline" className={emp.status === "Active" ? "text-emerald-600 border-emerald-200" : "text-amber-600 border-amber-200"}>
                      {emp.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </>
  );
}
