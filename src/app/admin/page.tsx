"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Clock,
  Users,
  IndianRupee,
  MapPin,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  adminStats,
  serviceDistribution,
  recentCustomers,
  indiaBranches,
  monthlyRequests,
} from "@/lib/data";
import { useRequests } from "@/context/requests-context";

export default function AdminDashboardPage() {
  const { requests, pendingCount } = useRequests();

  const stats = [
    { label: "Today's Requests", value: requests.length, icon: FileText, color: "from-[#0F4C81] to-[#1a6bb5]" },
    { label: "Pending Requests", value: pendingCount, icon: Clock, color: "from-[#F59E0B] to-[#d97706]" },
    { label: "Total Customers", value: adminStats.totalCustomers, icon: Users, color: "from-[#10B981] to-[#059669]" },
    { label: "Revenue (Monthly)", value: adminStats.revenue, icon: IndianRupee, color: "from-[#38BDF8] to-[#0ea5e9]", isText: true },
  ];
  return (
    <>
      <DashboardNavbar title="Admin Dashboard" subtitle="Overview of platform operations" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <motion.div whileHover={{ y: -2 }}>
                <Card className="border-0 shadow-md overflow-hidden">
                  <div className={`h-1 bg-gradient-to-r ${stat.color}`} />
                  <CardContent className="p-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{stat.label}</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">
                        {stat.isText ? stat.value : stat.value}
                      </p>
                    </div>
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <FadeIn className="lg:col-span-2">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Monthly Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={monthlyRequests}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="requests" fill="#0F4C81" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Service Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={serviceDistribution} dataKey="value" cx="50%" cy="50%" outerRadius={70}>
                      {serviceDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1.5 mt-2">
                  {serviceDistribution.map((item) => (
                    <div key={item.name} className="flex justify-between text-xs">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                        {item.name}
                      </span>
                      <span>{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <FadeIn>
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Recent Requests</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.slice(0, 5).map((req) => (
                      <TableRow key={req.id}>
                        <TableCell className="font-mono text-xs text-[#0F4C81]">{req.id}</TableCell>
                        <TableCell className="text-sm">
                          <p>{req.service}</p>
                          <p className="text-xs text-slate-400">{req.customerName}</p>
                        </TableCell>
                        <TableCell><StatusBadge status={req.status} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-base font-semibold">Recent Customers</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Company</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Requests</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentCustomers.map((c) => (
                      <TableRow key={c.email}>
                        <TableCell className="text-sm font-medium">{c.name}</TableCell>
                        <TableCell className="text-xs text-slate-500">{c.joined}</TableCell>
                        <TableCell className="text-sm">{c.requests}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <FadeIn>
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0F4C81]" />
                Branch Network — India
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative h-64 rounded-xl bg-gradient-to-br from-[#0F4C81]/5 to-[#38BDF8]/10 overflow-hidden">
                <svg viewBox="0 0 400 400" className="w-full h-full opacity-30">
                  <path d="M120,80 Q200,60 280,100 Q320,180 300,260 Q240,340 160,320 Q80,280 100,180 Q110,120 120,80" fill="#0F4C81" opacity="0.15" />
                </svg>
                {indiaBranches.map((branch, i) => (
                  <motion.div
                    key={branch.city}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="absolute"
                    style={{
                      left: `${15 + (branch.lng - 68) * 2.5}%`,
                      top: `${25 + (35 - branch.lat) * 3}%`,
                    }}
                  >
                    <div className="relative group">
                      <div className="h-3 w-3 rounded-full bg-[#EF4444] border-2 border-white shadow-lg animate-pulse" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-0.5 rounded bg-[#0F4C81] text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        {branch.city}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {indiaBranches.map((b) => (
                  <span key={b.city} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600">
                    {b.city}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
