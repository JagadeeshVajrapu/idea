"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, Circle, XCircle } from "lucide-react";

const allSteps = [
  { key: "submitted", label: "Submitted" },
  { key: "reviewing", label: "Under Review" },
  { key: "approved", label: "Approved" },
  { key: "assigned", label: "Staff Assigned" },
  { key: "in-progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
];

interface RequestTimelineProps {
  steps: readonly string[];
  status: string;
  compact?: boolean;
}

export function RequestTimeline({ steps, status, compact = false }: RequestTimelineProps) {
  const isCancelled = status === "cancelled";
  const currentIndex = steps.length - 1;

  return (
    <div className={cn("flex items-center", compact ? "gap-1" : "gap-0")}>
      {allSteps.map((s, i) => {
        const stepIndex = steps.indexOf(s.key);
        const isDone = stepIndex !== -1 && stepIndex <= currentIndex;
        const isCurrent = stepIndex === currentIndex && !isCancelled;
        const isCancelledHere = isCancelled && i === 1;

        if (compact && !isDone && !isCurrent) return null;

        return (
          <div key={s.key} className="flex items-center">
            <div className={cn("flex flex-col items-center", compact ? "min-w-0" : "min-w-[72px]")}>
              <div className={cn(
                "flex items-center justify-center rounded-full transition-all",
                compact ? "h-6 w-6" : "h-8 w-8",
                isCancelledHere ? "bg-red-100 text-red-500" :
                isDone ? "bg-[#10B981] text-white" :
                isCurrent ? "bg-[#1E40AF] text-white ring-4 ring-[#1E40AF]/20" :
                "bg-[#F1F3F9] text-[#CBD5E1]"
              )}>
                {isCancelledHere ? <XCircle className="h-3.5 w-3.5" /> :
                 isDone ? <CheckCircle2 className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} /> :
                 <Circle className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />}
              </div>
              {!compact && (
                <span className={cn(
                  "text-[10px] mt-1.5 text-center leading-tight",
                  isDone || isCurrent ? "text-[#0B1220] font-medium" : "text-[#CBD5E1]"
                )}>
                  {isCancelledHere ? "Cancelled" : s.label}
                </span>
              )}
            </div>
            {i < allSteps.length - 1 && (
              <div className={cn(
                "h-0.5 transition-all",
                compact ? "w-4 mx-0.5" : "w-8 mx-1",
                isDone && steps.indexOf(allSteps[i + 1]?.key) !== -1 ? "bg-[#10B981]" : "bg-[#E8ECF4]"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}
