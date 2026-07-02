"use client";

import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSettingsPage() {
  return (
    <>
      <DashboardNavbar title="Settings" subtitle="Platform configuration" />
      <div className="p-6 max-w-2xl space-y-6">
        <FadeIn>
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-base">General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Platform Name</Label>
                <Input defaultValue="Rakshak Service Management Platform" className="mt-1.5" />
              </div>
              <div>
                <Label>Support Email</Label>
                <Input defaultValue="support@rakshakgroup.com" className="mt-1.5" />
              </div>
              <div>
                <Label>Support Phone</Label>
                <Input defaultValue="+91 1800-123-4567" className="mt-1.5" />
              </div>
              <Button className="bg-[#0F4C81]">Save Settings</Button>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
