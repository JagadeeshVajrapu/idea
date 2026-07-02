"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { getDashboardPath, type UserRole } from "@/lib/auth/accounts";
import { Loader2 } from "lucide-react";

interface RoleGuardProps {
  role: UserRole | UserRole[];
  children: ReactNode;
}

export function RoleGuard({ role, children }: RoleGuardProps) {
  const { session, isLoading } = useAuth();
  const router = useRouter();
  const allowed = useMemo(() => (Array.isArray(role) ? role : [role]), [role]);

  useEffect(() => {
    if (isLoading) return;
    if (!session) {
      router.replace("/auth/login");
      return;
    }
    if (!allowed.includes(session.role)) {
      router.replace(getDashboardPath(session.role));
    }
  }, [session, isLoading, allowed, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#1E3A5F]" />
        <p className="text-sm text-[#64748B]">Loading your workspace...</p>
      </div>
    );
  }

  if (!session || !allowed.includes(session.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="h-6 w-6 animate-spin text-[#1E3A5F]" />
      </div>
    );
  }

  return <>{children}</>;
}
