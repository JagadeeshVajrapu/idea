"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, PlusCircle, FileText, Bell, User, Settings, LogOut, ChevronLeft, Zap } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import { useSidebarCollapse } from "@/hooks/use-sidebar-collapse";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/book", label: "Book Service", icon: PlusCircle, accent: true },
  { href: "/dashboard/requests", label: "My Requests", icon: FileText },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, session } = useAuth();
  const { collapsed, setCollapsed } = useSidebarCollapse();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <aside className={cn("fixed left-0 top-0 z-40 h-screen bg-white border-r border-[#E2E8F0] transition-[width] duration-200 flex flex-col", collapsed ? "w-[72px]" : "w-64")}>
      <div className="flex h-14 sm:h-16 items-center justify-between px-3 sm:px-4 border-b border-[#E2E8F0]">
        {!collapsed && (
          <Link href="/dashboard" prefetch>
            <Logo size="sm" showText={false} />
          </Link>
        )}
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="p-2 rounded-xl hover:bg-[#F1F5F9] text-[#64748B]" aria-label="Toggle sidebar">
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>
      {!collapsed && session && (
        <div className="mx-3 mt-3 p-3 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE]">
          <p className="text-xs font-bold text-[#1E3A5F] uppercase">Customer portal</p>
          <p className="text-sm font-semibold text-[#0F172A] mt-0.5 truncate">{session.name}</p>
          <div className="flex items-center gap-2 text-[#1E3A5F] text-xs font-bold mt-2"><Zap className="h-3.5 w-3.5" /> Live tracking</div>
        </div>
      )}
      <nav className="flex-1 p-2 sm:p-3 space-y-0.5 mt-2 overflow-y-auto">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} prefetch className="block">
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors",
                  active ? "gradient-primary text-white shadow-md" :
                  item.accent ? "text-[#C5A572] hover:bg-amber-50" : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1E3A5F]"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </div>
            </Link>
          );
        })}
      </nav>
      <div className="p-2 sm:p-3 border-t border-[#E2E8F0]">
        <button type="button" onClick={handleLogout} className="w-full">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors">
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && "Logout"}
          </div>
        </button>
      </div>
    </aside>
  );
}
