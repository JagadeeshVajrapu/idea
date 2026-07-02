"use client";

import { AuthProvider } from "@/context/auth-context";
import { RequestsProvider } from "@/context/requests-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <RequestsProvider>{children}</RequestsProvider>
    </AuthProvider>
  );
}
