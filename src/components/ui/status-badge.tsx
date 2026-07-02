import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { RequestStatus } from "@/lib/types/requests";

const statusConfig: Record<RequestStatus, { label: string; className: string }> = {
  pending: { label: "Pending Review", className: "bg-blue-50 text-blue-700 border-blue-200" },
  approved: { label: "Approved", className: "bg-violet-50 text-violet-700 border-violet-200" },
  assigned: { label: "Staff Assigned", className: "bg-amber-50 text-amber-700 border-amber-200" },
  "in-progress": { label: "In Progress", className: "bg-orange-50 text-orange-700 border-orange-200" },
  completed: { label: "Completed", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-700 border-red-200" },
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  const config = statusConfig[status] ?? statusConfig.pending;
  return (
    <Badge variant="outline" className={cn("font-semibold text-xs px-2.5 py-0.5 rounded-full", config.className)}>
      {config.label}
    </Badge>
  );
}
