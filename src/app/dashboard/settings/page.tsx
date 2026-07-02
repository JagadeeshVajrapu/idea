"use client";

import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <>
      <DashboardNavbar title="Settings" subtitle="Configure your preferences" />
      <div className="p-6 max-w-2xl space-y-6">
        <FadeIn>
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-base">Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Email notifications", desc: "Receive updates via email" },
                { label: "SMS alerts", desc: "Get SMS for urgent requests" },
                { label: "Push notifications", desc: "Browser push notifications" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                  <input type="checkbox" defaultChecked className="h-4 w-4 rounded accent-[#0F4C81]" />
                </div>
              ))}
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-base">Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start">Change Password</Button>
              <Button variant="outline" className="w-full justify-start">Enable Two-Factor Authentication</Button>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
