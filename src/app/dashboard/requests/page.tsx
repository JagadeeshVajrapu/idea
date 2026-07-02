"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Search, User } from "lucide-react";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { StatusBadge } from "@/components/ui/status-badge";
import { RequestTimeline } from "@/components/ui/request-timeline";
import { RequestDetailPanel } from "@/components/requests/request-detail-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useRequests } from "@/context/requests-context";
import { useAuth } from "@/context/auth-context";
import type { ServiceRequest } from "@/lib/types/requests";
import { toast } from "sonner";

export default function RequestsPage() {
  const { session } = useAuth();
  const { customerRequests, sendMessage, cancelRequest } = useRequests();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ServiceRequest | null>(null);

  const filtered = customerRequests.filter(
    (r) =>
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.service.toLowerCase().includes(search.toLowerCase())
  );

  const openRequest = (req: ServiceRequest) => {
    const fresh = customerRequests.find((r) => r.id === req.id) ?? req;
    setSelected(fresh);
  };

  return (
    <>
      <DashboardNavbar
        title="My Requests"
        subtitle="Track bookings and live updates from operations · Live sync"
      />
      <div className="p-6">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <Input placeholder="Search your requests..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-11 bg-white rounded-xl" />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E2E8F0]">
            <p className="text-[#64748B]">No requests yet. Book a service to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((req, i) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden hover:shadow-md transition-all"
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-5">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="font-mono text-sm font-bold text-[#1E3A5F]">{req.id}</span>
                        <StatusBadge status={req.status} />
                        <span className="text-xs text-[#64748B] capitalize">{req.billingPlan} plan</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#0F172A]">{req.service}</h3>
                      <p className="text-sm text-[#64748B] mt-1">{req.category} · {req.city}</p>
                      {req.assignedEmployee && (
                        <p className="text-xs text-emerald-700 mt-2 flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          Assigned: {req.assignedEmployee.name}
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-[#64748B]">Scheduled: {req.preferredDate} · {req.preferredTime}</p>
                  </div>

                  <div className="mb-5 overflow-x-auto pb-2">
                    <RequestTimeline steps={req.timeline} status={req.status} />
                  </div>

                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-xs text-[#94A3B8]">{req.messages.length} messages</p>
                    <Button variant="outline" size="sm" onClick={() => openRequest(req)} className="rounded-xl border-[#E2E8F0]">
                      <Eye className="h-4 w-4 mr-1.5" /> View & chat
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="sm:max-w-lg rounded-2xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Request {selected?.id}</DialogTitle>
          </DialogHeader>
          {selected && (
            <RequestDetailPanel
              key={selected.id}
              request={customerRequests.find((r) => r.id === selected.id) ?? selected}
              mode="customer"
              onSendMessage={(text) => {
                sendMessage(selected.id, "customer", session?.name ?? "Customer", text);
                toast.success("Message sent");
              }}
              onCancel={() => {
                cancelRequest(selected.id, "customer", "Customer requested cancellation.");
                toast.success("Cancellation requested");
                setSelected(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
