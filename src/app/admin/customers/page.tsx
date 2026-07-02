"use client";

import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { recentCustomers } from "@/lib/data";

export default function AdminCustomersPage() {
  return (
    <>
      <DashboardNavbar title="Customers" subtitle="Manage registered customers" />
      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search customers..." className="pl-9 w-full sm:w-72" />
          </div>
          <Button className="bg-[#0F4C81]"><Plus className="mr-2 h-4 w-4" /> Add Customer</Button>
        </div>
        <FadeIn>
          <Card className="border-0 shadow-md">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Company</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Requests</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentCustomers.map((c) => (
                    <TableRow key={c.email}>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell className="text-slate-500">{c.email}</TableCell>
                      <TableCell className="text-slate-500">{c.joined}</TableCell>
                      <TableCell>{c.requests}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
