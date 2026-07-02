"use client";

import { Bell } from "lucide-react";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { notifications } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function NotificationsPage() {
  return (
    <>
      <DashboardNavbar title="Notifications" subtitle="Stay updated on your requests" />
      <div className="p-6 max-w-3xl space-y-3">
        {notifications.map((notif, i) => (
          <FadeIn key={notif.id} delay={i * 0.1}>
            <Card className={cn("border-0 shadow-sm", !notif.read && "border-l-4 border-l-[#0F4C81]")}>
              <CardContent className="p-4 flex items-start gap-4">
                <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", notif.read ? "bg-slate-100" : "bg-[#0F4C81]/10")}>
                  <Bell className={cn("h-5 w-5", notif.read ? "text-slate-400" : "text-[#0F4C81]")} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-slate-900 text-sm">{notif.title}</h4>
                    <span className="text-xs text-slate-400">{notif.time}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">{notif.message}</p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </>
  );
}
