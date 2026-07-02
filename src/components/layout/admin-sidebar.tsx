"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Shield,
  LayoutDashboard,
  Users,
  Wrench,
  FileText,
  UserCheck,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/auth-context";
import { useRequests } from "@/context/requests-context";
import { useSidebarCollapse } from "@/hooks/use-sidebar-collapse";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/requests", label: "Service Requests", icon: FileText },
  { href: "/admin/employees", label: "Employees", icon: UserCheck },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, session } = useAuth();
  const { pendingCount } = useRequests();
  const { collapsed, setCollapsed } = useSidebarCollapse();

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-[#0F172A] text-white transition-[width] duration-200 flex flex-col",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className="flex h-14 sm:h-16 items-center justify-between px-3 sm:px-4 border-b border-white/10">
        {!collapsed && (
          <Link href="/admin" prefetch className="flex items-center gap-2 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-sm block">Admin Portal</span>
              <span className="text-[10px] text-white/50 block truncate">{session?.name}</span>
            </div>
          </Link>
        )}
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg hover:bg-white/10 text-white/70" aria-label="Toggle sidebar">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      <nav className="flex-1 p-2 sm:p-3 space-y-0.5 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const showBadge = item.href === "/admin/requests" && pendingCount > 0;
          return (
            <Link key={item.href} href={item.href} prefetch className="block">
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  isActive ? "bg-white/15 text-white shadow-lg" : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {showBadge && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0">{pendingCount}</span>
                    )}
                  </>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-2 sm:p-3 border-t border-white/10">
        <button type="button" onClick={handleLogout} className="w-full">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-300 hover:bg-white/10 transition-colors">
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </div>
        </button>
      </div>
    </aside>
  );
}
