"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ClipboardList, CheckCircle2, Clock, ArrowRight, Play } from "lucide-react";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { useRequests } from "@/context/requests-context";
import { toast } from "sonner";

export default function EmployeeDashboardPage() {
  const { session } = useAuth();
  const { employeeRequests, startService, completeRequest } = useRequests();

  const assigned = employeeRequests.filter((r) => r.status === "assigned").length;
  const inProgress = employeeRequests.filter((r) => r.status === "in-progress").length;
  const completed = employeeRequests.filter((r) => r.status === "completed").length;

  const stats = [
    { label: "Assigned", value: assigned, icon: ClipboardList, color: "from-[#1E3A5F] to-[#1D4ED8]" },
    { label: "In Progress", value: inProgress, icon: Clock, color: "from-[#F59E0B] to-[#D97706]" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "from-[#10B981] to-[#059669]" },
  ];

  return (
    <>
      <DashboardNavbar
        title={`Hello, ${session?.name?.split(" ")[0] ?? "Professional"}`}
        subtitle="Your field assignments · Live sync enabled"
      />
      <div className="p-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl gradient-hero-premium p-6 text-white"
        >
          <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-1">Employee portal</p>
          <h2 className="text-xl font-bold mb-1">{session?.title}</h2>
          <p className="text-white/75 text-sm">View assigned jobs, update status, and message customers in real time.</p>
          <Button asChild className="mt-4 gradient-gold text-[#0F172A] border-0 font-bold rounded-xl">
            <Link href="/employee/assignments">View assignments <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-sm"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white mb-3`}>
                <s.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-black text-[#0F172A]">{s.value}</p>
              <p className="text-sm text-[#64748B]">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
          <div className="p-5 border-b border-[#E2E8F0] flex justify-between items-center">
            <h3 className="font-semibold text-[#0F172A]">Recent assignments</h3>
            <Link href="/employee/assignments" className="text-sm text-[#1E3A5F] font-medium">View all</Link>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {employeeRequests.slice(0, 5).map((req) => (
              <div key={req.id} className="p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-[#1E3A5F]">{req.id}</p>
                  <p className="font-semibold text-[#0F172A]">{req.service}</p>
                  <p className="text-xs text-[#64748B]">{req.city} · {req.preferredDate}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <StatusBadge status={req.status} />
                  {req.status === "assigned" && session && (
                    <Button
                      size="sm"
                      className="rounded-lg h-8 gradient-primary text-white border-0"
                      onClick={() => {
                        startService(req.id, {
                          from: "employee",
                          senderName: session.name,
                          message: "I have started the service at your location.",
                        });
                        toast.success("Service started");
                      }}
                    >
                      <Play className="h-3.5 w-3.5 mr-1" /> Start
                    </Button>
                  )}
                  {req.status === "in-progress" && session && (
                    <Button
                      size="sm"
                      className="rounded-lg h-8 bg-emerald-600 hover:bg-emerald-700 text-white"
                      onClick={() => {
                        completeRequest(req.id, {
                          from: "employee",
                          senderName: session.name,
                          message: "Service completed. Thank you!",
                        });
                        toast.success("Job completed");
                      }}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Done
                    </Button>
                  )}
                </div>
              </div>
            ))}
            {employeeRequests.length === 0 && (
              <p className="p-8 text-center text-[#64748B] text-sm">No assignments yet. Admin will assign jobs to you.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
