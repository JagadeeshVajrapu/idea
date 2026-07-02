"use client";

import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ProfilePage() {
  return (
    <>
      <DashboardNavbar title="Profile" subtitle="Manage your account information" />
      <div className="p-6 max-w-2xl">
        <FadeIn>
          <Card className="border-0 shadow-md">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-8">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-[#0F4C81] text-white text-2xl">RK</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Rajesh Kumar</h2>
                  <p className="text-slate-500">Facility Manager at Tata Steel</p>
                </div>
              </div>
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label>First Name</Label>
                    <Input defaultValue="Rajesh" className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input defaultValue="Kumar" className="mt-1.5" />
                  </div>
                </div>
                <div>
                  <Label>Email</Label>
                  <Input defaultValue="rajesh.kumar@tatasteel.com" className="mt-1.5" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input defaultValue="+91 98765 43210" className="mt-1.5" />
                </div>
                <div>
                  <Label>Company</Label>
                  <Input defaultValue="Tata Steel Limited" className="mt-1.5" />
                </div>
                <Button className="bg-[#0F4C81]">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
