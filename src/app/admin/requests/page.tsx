"use client";

import { useState, useMemo, useEffect } from "react";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RequestDetailPanel } from "@/components/requests/request-detail-panel";
import { useRequests } from "@/context/requests-context";
import { getEmployeeById, getEmployeesForRequest } from "@/lib/data/employees";
import type { ServiceRequest } from "@/lib/types/requests";
import { toast } from "sonner";

export default function AdminRequestsPage() {
  const {
    requests,
    pendingCount,
    approveRequest,
    assignEmployee,
    startService,
    completeRequest,
    cancelRequest,
    sendMessage,
  } = useRequests();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "pending">("all");

  const selected = useMemo(
    () => (selectedId ? requests.find((r) => r.id === selectedId) ?? null : null),
    [requests, selectedId]
  );

  const filtered = useMemo(() => {
    if (filter === "pending") return requests.filter((r) => r.status === "pending");
    return requests;
  }, [requests, filter]);

  const availableEmployees = useMemo(
    () => (selected ? getEmployeesForRequest(selected.categorySlug) : []),
    [selected]
  );

  useEffect(() => {
    if (selectedId && !requests.find((r) => r.id === selectedId)) {
      setSelectedId(null);
    }
  }, [requests, selectedId]);

  return (
    <>
      <DashboardNavbar
        title="Service Requests"
        subtitle="Review, approve and assign workforce · Real-time sync"
      />
      <div className="p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")} className="rounded-xl">
            All ({requests.length})
          </Button>
          <Button variant={filter === "pending" ? "default" : "outline"} size="sm" onClick={() => setFilter("pending")} className="rounded-xl">
            Pending
            {pendingCount > 0 && (
              <Badge className="ml-2 bg-red-500 text-white">{pendingCount}</Badge>
            )}
          </Button>
        </div>

        <Card className="border border-[#E2E8F0] shadow-sm">
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#F8FAFC]">
                  <TableHead>Request #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-10 text-[#64748B]">
                      No requests in this view.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((req) => (
                    <TableRow key={req.id} className="hover:bg-[#F8FAFC]/80">
                      <TableCell className="font-mono text-sm text-[#1E3A5F] font-medium">{req.id}</TableCell>
                      <TableCell>
                        <p className="font-medium text-sm text-[#0F172A]">{req.customerName}</p>
                        <p className="text-xs text-[#64748B]">{req.customerEmail}</p>
                      </TableCell>
                      <TableCell className="font-medium text-sm">{req.service}</TableCell>
                      <TableCell className="text-xs capitalize text-[#64748B]">{req.billingPlan}</TableCell>
                      <TableCell className="text-sm text-[#64748B]">{req.city}</TableCell>
                      <TableCell><StatusBadge status={req.status} /></TableCell>
                      <TableCell className="text-sm text-[#64748B]">
                        {req.assignedEmployee?.name ?? "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm" className="rounded-lg" onClick={() => setSelectedId(req.id)}>
                          Manage
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelectedId(null)}>
        <DialogContent className="sm:max-w-xl rounded-2xl max-h-[92vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Manage request</DialogTitle>
          </DialogHeader>
          {selected && (
            <RequestDetailPanel
              key={selected.id}
              request={selected}
              mode="admin"
              employees={availableEmployees}
              onSendMessage={(text) => {
                sendMessage(selected.id, "admin", "Operations Team", text);
                toast.success("Message sent to customer");
              }}
              onApprove={() => {
                approveRequest(selected.id, "Your request has been approved. We will assign a professional shortly.");
                toast.success("Request approved");
              }}
              onAssign={(employeeId, message) => {
                const emp = getEmployeeById(employeeId);
                if (!emp) {
                  toast.error("Employee not found");
                  return;
                }
                assignEmployee(
                  selected.id,
                  { id: emp.id, name: emp.name, role: emp.role, phone: emp.phone, location: emp.location },
                  message
                );
                toast.success(`Assigned ${emp.name} — employee portal updated`);
              }}
              onStart={() => {
                startService(selected.id, {
                  from: "admin",
                  senderName: "Operations Team",
                  message: "Service has been marked in progress.",
                });
                toast.success("Marked in progress");
              }}
              onComplete={() => {
                completeRequest(selected.id, {
                  from: "admin",
                  senderName: "Operations Team",
                  message: "Service completed successfully. Thank you for choosing Rakshak Connect!",
                });
                toast.success("Request completed");
              }}
              onCancel={() => {
                cancelRequest(selected.id, "admin", "Request cancelled by operations team.");
                toast.success("Request cancelled");
                setSelectedId(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
