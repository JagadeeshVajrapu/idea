"use client";

import { useState, useEffect } from "react";
import { Send, User, Shield, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/status-badge";
import { RequestTimeline } from "@/components/ui/request-timeline";
import type { ServiceRequest } from "@/lib/types/requests";
import { cn } from "@/lib/utils";

function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-IN", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  } catch {
    return iso;
  }
}

interface RequestDetailPanelProps {
  request: ServiceRequest;
  mode: "customer" | "admin" | "employee";
  onSendMessage: (text: string) => void;
  onApprove?: () => void;
  onAssign?: (employeeId: string, message: string) => void;
  onStart?: () => void;
  onComplete?: () => void;
  onCancel?: () => void;
  employees?: { id: string; name: string; role: string; location: string; phone: string }[];
}

export function RequestDetailPanel({
  request,
  mode,
  onSendMessage,
  onApprove,
  onAssign,
  onStart,
  onComplete,
  onCancel,
  employees = [],
}: RequestDetailPanelProps) {
  const [message, setMessage] = useState("");
  const [assignId, setAssignId] = useState("");
  const [assignNote, setAssignNote] = useState("");

  useEffect(() => {
    setAssignId(request.assignedEmployee?.id ?? "");
    setAssignNote("");
    setMessage("");
  }, [request.id, request.assignedEmployee?.id]);

  const handleSend = () => {
    if (!message.trim()) return;
    onSendMessage(message.trim());
    setMessage("");
  };

  const canAssign =
    onAssign &&
    (request.status === "pending" || request.status === "approved" || request.status === "assigned");

  const handleAssign = () => {
    if (!assignId || !onAssign) return;
    const emp = employees.find((e) => e.id === assignId);
    const defaultNote = emp
      ? `${emp.name} (${emp.role}) has been assigned to your service. Contact: ${emp.phone}`
      : "Your assigned professional will contact you shortly.";
    onAssign(assignId, assignNote.trim() || defaultNote);
    setAssignId("");
    setAssignNote("");
  };

  return (
    <div className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
      {/* Customer info — visible to admin */}
      <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="font-mono font-bold text-[#1E3A5F]">{request.id}</span>
          <StatusBadge status={request.status} />
        </div>
        {(mode === "admin" || mode === "employee") && (
          <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
            <p className="text-xs font-bold text-[#64748B] uppercase tracking-wide">Customer</p>
            <p className="font-semibold text-[#0F172A] flex items-center gap-2">
              <User className="h-4 w-4 text-[#1E3A5F]" />
              {request.customerName}
            </p>
            {mode === "admin" && <p className="text-[#64748B]">{request.customerEmail}</p>}
            <p className="text-[#64748B] flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{request.customerPhone}</p>
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-2 pt-2 text-sm">
          <div><span className="text-[#64748B]">Service</span><p className="font-medium">{request.service}</p></div>
          <div><span className="text-[#64748B]">Plan</span><p className="font-medium capitalize">{request.billingPlan} · {request.billingPrice}</p></div>
          <div><span className="text-[#64748B]">Location</span><p className="font-medium">{request.city} — {request.address}</p></div>
          <div><span className="text-[#64748B]">Schedule</span><p className="font-medium">{request.preferredDate} at {request.preferredTime}</p></div>
        </div>
        {request.description && <p className="text-[#64748B] text-sm pt-1">{request.description}</p>}
      </div>

      <div className="overflow-x-auto pb-2">
        <RequestTimeline steps={request.timeline} status={request.status} />
      </div>

      {request.assignedEmployee && (
        <div className="flex items-center gap-3 p-4 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]">
          <Avatar className="h-11 w-11">
            <AvatarFallback className="bg-[#059669] text-white text-sm">
              {request.assignedEmployee.name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-xs font-bold text-[#059669] uppercase">Assigned professional</p>
            <p className="font-semibold text-[#0F172A]">{request.assignedEmployee.name}</p>
            <p className="text-xs text-[#64748B]">{request.assignedEmployee.role} · {request.assignedEmployee.phone}</p>
          </div>
        </div>
      )}

      {/* Messages thread */}
      <div>
        <p className="text-sm font-bold text-[#0F172A] mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Live updates
        </p>
        <div className="space-y-3 max-h-48 overflow-y-auto rounded-xl border border-[#E2E8F0] p-3 bg-white">
          {request.messages.map((m) => {
            const own =
              (mode === "customer" && m.from === "customer") ||
              (mode === "admin" && m.from === "admin") ||
              (mode === "employee" && m.from === "employee");
            return (
            <div
              key={m.id}
              className={cn("flex gap-2 text-sm", own ? "flex-row-reverse" : "flex-row")}
            >
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className={cn(
                  "text-xs",
                  m.from === "admin" ? "bg-[#1E3A5F] text-white" :
                  m.from === "employee" ? "bg-[#059669] text-white" : "bg-[#C5A572] text-white"
                )}>
                  {m.from === "admin" ? <Shield className="h-3.5 w-3.5" /> : m.senderName[0]}
                </AvatarFallback>
              </Avatar>
              <div className={cn(
                "max-w-[85%] rounded-xl px-3 py-2",
                m.from === "admin" ? "bg-[#EFF6FF]" :
                m.from === "employee" ? "bg-[#ECFDF5]" : "bg-[#F8FAFC]"
              )}>
                <p className="text-[10px] font-semibold text-[#64748B] mb-0.5">{m.senderName}</p>
                <p className="text-[#0F172A]">{m.text}</p>
                <p className="text-[10px] text-[#94A3B8] mt-1">{formatTime(m.createdAt)}</p>
              </div>
            </div>
          );})}
        </div>
      </div>

      <div className="flex gap-2">
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            mode === "admin" ? "Message customer..." :
            mode === "employee" ? "Message customer..." :
            "Reply to operations team..."
          }
          className="rounded-xl"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button type="button" onClick={handleSend} className="gradient-primary text-white border-0 shrink-0 rounded-xl">
          <Send className="h-4 w-4" />
        </Button>
      </div>

      {/* Admin actions */}
      {mode === "admin" && (
        <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
          {request.status === "pending" && onApprove && (
            <Button onClick={onApprove} className="w-full gradient-gold text-[#0F172A] font-bold rounded-xl">
              Approve request
            </Button>
          )}
          {canAssign && (
            <div className="space-y-2">
              <Label>Assign employee</Label>
              {employees.length === 0 ? (
                <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">
                  No active employees available for this service category.
                </p>
              ) : (
                <>
                  <Select
                    value={assignId || undefined}
                    onValueChange={(value) => {
                      setAssignId(value ?? "");
                      const emp = employees.find((e) => e.id === value);
                      if (emp && !assignNote.trim()) {
                        setAssignNote(
                          `${emp.name} (${emp.role}) has been assigned to your service. Contact: ${emp.phone}`
                        );
                      }
                    }}
                  >
                    <SelectTrigger className="w-full h-11 rounded-xl border-[#E2E8F0]">
                      <SelectValue placeholder="Select professional..." />
                    </SelectTrigger>
                    <SelectContent className="z-[200] max-h-60">
                      {employees.map((e) => (
                        <SelectItem key={e.id} value={e.id}>
                          {e.name} — {e.role} ({e.location})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Textarea
                    value={assignNote}
                    onChange={(e) => setAssignNote(e.target.value)}
                    placeholder="Assignment message to customer..."
                    rows={2}
                    className="rounded-xl"
                  />
                  <Button
                    type="button"
                    disabled={!assignId}
                    onClick={handleAssign}
                    className="w-full gradient-primary text-white border-0 rounded-xl"
                  >
                    {request.assignedEmployee ? "Reassign & notify customer" : "Assign & notify customer"}
                  </Button>
                </>
              )}
            </div>
          )}
          {request.status === "assigned" && onStart && (
            <Button onClick={onStart} variant="outline" className="w-full rounded-xl">Mark in progress</Button>
          )}
          {request.status === "in-progress" && onComplete && (
            <Button onClick={onComplete} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
              Mark completed
            </Button>
          )}
          {request.status !== "completed" && request.status !== "cancelled" && onCancel && (
            <Button onClick={onCancel} variant="outline" className="w-full text-red-600 border-red-200 rounded-xl">
              Cancel request
            </Button>
          )}
        </div>
      )}

      {mode === "employee" && (
        <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
          {request.status === "assigned" && onStart && (
            <Button onClick={onStart} className="w-full gradient-primary text-white border-0 rounded-xl font-semibold">
              Start service at site
            </Button>
          )}
          {request.status === "in-progress" && onComplete && (
            <Button onClick={onComplete} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold">
              Mark job completed
            </Button>
          )}
        </div>
      )}

      {mode === "customer" && request.status === "pending" && onCancel && (
        <Button onClick={onCancel} variant="outline" className="w-full text-red-600 border-red-200 rounded-xl">
          Cancel request
        </Button>
      )}
    </div>
  );
}
