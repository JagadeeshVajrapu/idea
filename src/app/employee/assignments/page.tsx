"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Eye, MapPin, Phone, User, Play, CheckCircle2 } from "lucide-react";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { StatusBadge } from "@/components/ui/status-badge";
import { RequestTimeline } from "@/components/ui/request-timeline";
import { RequestDetailPanel } from "@/components/requests/request-detail-panel";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/context/auth-context";
import { useRequests } from "@/context/requests-context";
import type { ServiceRequest } from "@/lib/types/requests";
import { toast } from "sonner";

export default function EmployeeAssignmentsPage() {
  const { session } = useAuth();
  const { employeeRequests, sendMessage, startService, completeRequest } = useRequests();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => (selectedId ? employeeRequests.find((r) => r.id === selectedId) ?? null : null),
    [employeeRequests, selectedId]
  );

  const handleStart = (req: ServiceRequest) => {
    if (!session) return;
    startService(req.id, {
      from: "employee",
      senderName: session.name,
      message: "I have started the service at your location.",
    });
    toast.success("Marked in progress");
  };

  const handleComplete = (req: ServiceRequest) => {
    if (!session) return;
    completeRequest(req.id, {
      from: "employee",
      senderName: session.name,
      message: "Service completed. Thank you for choosing Rakshak Connect!",
    });
    toast.success("Job marked completed");
  };

  return (
    <>
      <DashboardNavbar title="My Assignments" subtitle="Jobs assigned to you · Updates sync in real time" />
      <div className="p-6 space-y-4">
        {employeeRequests.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0]">
            <p className="text-[#64748B]">No jobs assigned yet.</p>
            <p className="text-sm text-[#94A3B8] mt-1">When admin assigns you to a request, it will appear here instantly.</p>
          </div>
        ) : (
          employeeRequests.map((req, i) => (
            <motion.div
              key={req.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="font-mono text-sm font-bold text-[#1E3A5F]">{req.id}</span>
                    <StatusBadge status={req.status} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">{req.service}</h3>
                  <p className="text-sm text-[#64748B] capitalize">{req.billingPlan} plan · {req.billingPrice}</p>
                </div>
                <div className="text-sm space-y-1 text-[#64748B]">
                  <p className="flex items-center gap-1.5"><User className="h-4 w-4" />{req.customerName}</p>
                  <p className="flex items-center gap-1.5"><Phone className="h-4 w-4" />{req.customerPhone}</p>
                  <p className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{req.address}, {req.city}</p>
                  <p className="font-medium text-[#0F172A]">Schedule: {req.preferredDate} · {req.preferredTime}</p>
                </div>
              </div>
              <RequestTimeline steps={req.timeline} status={req.status} compact />
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                {req.status === "assigned" && (
                  <Button size="sm" className="rounded-xl gradient-primary text-white border-0" onClick={() => handleStart(req)}>
                    <Play className="h-4 w-4 mr-1.5" /> Start service
                  </Button>
                )}
                {req.status === "in-progress" && (
                  <Button size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => handleComplete(req)}>
                    <CheckCircle2 className="h-4 w-4 mr-1.5" /> Complete job
                  </Button>
                )}
                <Button variant="outline" size="sm" className="rounded-xl" onClick={() => setSelectedId(req.id)}>
                  <Eye className="h-4 w-4 mr-1.5" /> Manage job
                </Button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelectedId(null)}>
        <DialogContent className="sm:max-w-lg rounded-2xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Job {selected?.id}</DialogTitle>
          </DialogHeader>
          {selected && session && (
            <RequestDetailPanel
              key={selected.id}
              request={selected}
              mode="employee"
              onSendMessage={(text) => {
                sendMessage(selected.id, "employee", session.name, text);
                toast.success("Message sent to customer");
              }}
              onStart={() => handleStart(selected)}
              onComplete={() => handleComplete(selected)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
