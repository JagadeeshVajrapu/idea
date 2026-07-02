"use client";

import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { getDashboardPath } from "@/lib/auth/accounts";

interface DashboardNavbarProps {
  title: string;
  subtitle?: string;
}

export function DashboardNavbar({ title, subtitle }: DashboardNavbarProps) {
  const { session, logout } = useAuth();
  const router = useRouter();
  const dashboardHref = session ? getDashboardPath(session.role) : "/auth/login";

  const initials = session?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2) ?? "RC";

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 sm:h-16 items-center justify-between border-b border-[#E2E8F0] bg-white/90 backdrop-blur-xl px-4 sm:px-6">
      <div className="min-w-0 flex-1">
        <Link href={dashboardHref} prefetch className="block hover:opacity-80 transition-opacity">
          <h1 className="text-base sm:text-lg font-semibold text-[#0F172A] truncate">{title}</h1>
          {subtitle && <p className="text-xs text-[#64748B] truncate">{subtitle}</p>}
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <Input placeholder="Search..." className="pl-9 w-48 lg:w-64 bg-[#F8FAFC] border-[#E2E8F0] rounded-xl" />
        </div>

        {session?.role === "customer" && (
          <Button variant="ghost" size="icon" className="relative shrink-0" asChild>
            <Link href="/dashboard/notifications" prefetch>
              <Bell className="h-5 w-5 text-[#64748B]" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
            </Link>
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-xl p-1 hover:bg-[#F1F5F9] outline-none">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-[#1E3A5F] text-white text-xs">{initials}</AvatarFallback>
            </Avatar>
            <span className="hidden md:block text-sm font-medium text-[#0F172A] max-w-[120px] truncate">{session?.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <div className="px-3 py-2 border-b border-[#E2E8F0] mb-1">
              <p className="text-sm font-semibold">{session?.name}</p>
              <p className="text-xs text-[#64748B] capitalize">{session?.role} · {session?.email}</p>
            </div>
            {session?.role === "customer" && (
              <>
                <DropdownMenuItem>
                  <Link href="/dashboard/profile" prefetch className="w-full">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/dashboard/settings" prefetch className="w-full">Settings</Link>
                </DropdownMenuItem>
              </>
            )}
            {session && (
              <DropdownMenuItem>
                <Link href={dashboardHref} prefetch className="w-full">Dashboard</Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={handleLogout}>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
