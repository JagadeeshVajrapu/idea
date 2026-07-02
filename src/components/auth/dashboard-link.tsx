"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useAuth } from "@/context/auth-context";
import { getDashboardPath, PORTAL_PATH } from "@/lib/auth/accounts";

type DashboardLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  children: React.ReactNode;
};

/** Routes to the signed-in user's dashboard, or /portal (which redirects). */
export function DashboardLink({ children, ...props }: DashboardLinkProps) {
  const { session } = useAuth();
  const href = session ? getDashboardPath(session.role) : PORTAL_PATH;
  return (
    <Link href={href} prefetch {...props}>
      {children}
    </Link>
  );
}
