"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Clock, CheckCircle2, XCircle, PlusCircle, TrendingUp, Zap, ArrowRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { RequestTimeline } from "@/components/ui/request-timeline";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { monthlyRequests, serviceDistribution } from "@/lib/data";
import { useAuth } from "@/context/auth-context";
import { useRequests } from "@/context/requests-context";

export default function DashboardPage() {
  const { session } = useAuth();
  const { customerRequests } = useRequests();

  const stats = [
    { label: "Total Requests", value: customerRequests.length, icon: FileText, gradient: "from-[#1E40AF] to-[#3B82F6]" },
    { label: "Pending", value: customerRequests.filter((r) => r.status === "pending").length, icon: Clock, gradient: "from-[#F97316] to-[#FB923C]" },
    { label: "Completed", value: customerRequests.filter((r) => r.status === "completed").length, icon: CheckCircle2, gradient: "from-[#10B981] to-[#34D399]" },
    { label: "Cancelled", value: customerRequests.filter((r) => r.status === "cancelled").length, icon: XCircle, gradient: "from-[#EF4444] to-[#F87171]" },
  ];
  return (
    <>
      <DashboardNavbar title="Dashboard" subtitle={session ? `Welcome back, ${session.name.split(" ")[0]}` : "Welcome back"} />
      <div className="p-6 space-y-6">
        {/* Quick action banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl gradient-cta p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Need a service? Book in minutes.</p>
              <p className="text-white/80 text-sm">Instant confirmation · Staff in 24-48 hours</p>
            </div>
          </div>
          <Button asChild className="bg-white text-[#F97316] hover:bg-white/90 font-semibold shrink-0">
            <Link href="/book"><PlusCircle className="mr-2 h-4 w-4" /> Book Now</Link>
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-5 border border-[#E8ECF4] shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} text-white`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#0B1220]">{stat.value}</p>
              <p className="text-sm text-[#64748B] mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[#E8ECF4] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-[#0B1220]">Monthly Requests</h3>
              <TrendingUp className="h-4 w-4 text-[#10B981]" />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyRequests}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F3F9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E8ECF4" }} />
                <Bar dataKey="requests" fill="#1E40AF" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8ECF4] shadow-sm">
            <h3 className="font-semibold text-[#0B1220] mb-4">Service Mix</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={serviceDistribution} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3}>
                  {serviceDistribution.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {serviceDistribution.map((item) => (
                <div key={item.name} className="flex justify-between text-xs">
                  <span className="flex items-center gap-2 text-[#64748B]">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent requests */}
        <div className="bg-white rounded-2xl border border-[#E8ECF4] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-[#E8ECF4]">
            <h3 className="font-semibold text-[#0B1220]">Recent Requests</h3>
            <Button variant="ghost" size="sm" asChild className="text-[#1E40AF]">
              <Link href="/dashboard/requests">View All <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
          <div className="divide-y divide-[#E8ECF4]">
            {customerRequests.slice(0, 4).map((req, i) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 hover:bg-[#F7F8FC]/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="font-mono text-xs text-[#1E40AF]">{req.id}</p>
                    <p className="font-semibold text-[#0B1220]">{req.service}</p>
                    <p className="text-xs text-[#64748B]">{req.category} · {req.location}</p>
                  </div>
                  <StatusBadge status={req.status} />
                </div>
                <RequestTimeline steps={req.timeline} status={req.status} compact />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
