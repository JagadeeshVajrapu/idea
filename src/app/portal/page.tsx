"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { getDashboardPath } from "@/lib/auth/accounts";

export default function PortalPage() {
  const { session, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    router.replace(session ? getDashboardPath(session.role) : "/auth/login");
  }, [session, isLoading, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-[#1E3A5F]" />
      <p className="text-sm text-[#64748B]">Opening your dashboard...</p>
    </div>
  );
}
