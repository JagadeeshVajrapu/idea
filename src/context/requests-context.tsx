"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ServiceRequest } from "@/lib/types/requests";
import { useAuth } from "@/context/auth-context";
import {
  loadRequests,
  createRequest as storeCreate,
  approveRequest as storeApprove,
  assignEmployeeToRequest as storeAssign,
  completeRequest as storeComplete,
  cancelRequest as storeCancel,
  sendRequestMessage as storeMessage,
  startRequest as storeStart,
  filterCustomerRequests,
  filterEmployeeRequests,
} from "@/lib/store/requests-store";
import type { AssignedEmployee } from "@/lib/types/requests";

interface RequestsContextValue {
  requests: ServiceRequest[];
  customerRequests: ServiceRequest[];
  employeeRequests: ServiceRequest[];
  pendingCount: number;
  lastUpdated: number;
  refresh: () => void;
  createRequest: (data: Parameters<typeof storeCreate>[0]) => ServiceRequest;
  approveRequest: (id: string, message?: string) => void;
  assignEmployee: (id: string, employee: AssignedEmployee, message: string) => void;
  startService: (
    id: string,
    options?: { from?: "admin" | "employee"; senderName?: string; message?: string }
  ) => void;
  completeRequest: (
    id: string,
    options?: { message?: string; from?: "admin" | "employee"; senderName?: string }
  ) => void;
  cancelRequest: (id: string, by: "customer" | "admin", reason?: string) => void;
  sendMessage: (id: string, from: "customer" | "admin" | "employee", senderName: string, text: string) => void;
}

const RequestsContext = createContext<RequestsContextValue | null>(null);

export function RequestsProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [lastUpdated, setLastUpdated] = useState(0);

  const refresh = useCallback(() => {
    setRequests(loadRequests());
    setLastUpdated(Date.now());
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "rakshak-connect-requests") refresh();
    };
    const onCustom = () => refresh();
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("requests-updated", onCustom);
    document.addEventListener("visibilitychange", onVisible);
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") refresh();
    }, 2000);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("requests-updated", onCustom);
      document.removeEventListener("visibilitychange", onVisible);
      clearInterval(interval);
    };
  }, [refresh]);

  const customerRequests = useMemo(() => {
    if (!session || session.role !== "customer") return [];
    return filterCustomerRequests(requests, session.email);
  }, [requests, session]);

  const employeeRequests = useMemo(() => {
    if (!session || session.role !== "employee" || !session.employeeId) return [];
    return filterEmployeeRequests(requests, session.employeeId);
  }, [requests, session]);

  const pendingCount = useMemo(
    () => requests.filter((r) => r.status === "pending").length,
    [requests]
  );

  const value = useMemo<RequestsContextValue>(
    () => ({
      requests,
      customerRequests,
      employeeRequests,
      pendingCount,
      lastUpdated,
      refresh,
      createRequest: (data) => {
        const r = storeCreate(data);
        refresh();
        return r;
      },
      approveRequest: (id, message) => {
        storeApprove(id, message);
        refresh();
      },
      assignEmployee: (id, employee, message) => {
        storeAssign(id, employee, message);
        refresh();
      },
      startService: (id, options) => {
        storeStart(id, options);
        refresh();
      },
      completeRequest: (id, options) => {
        storeComplete(id, options);
        refresh();
      },
      cancelRequest: (id, by, reason) => {
        storeCancel(id, by, reason);
        refresh();
      },
      sendMessage: (id, from, senderName, text) => {
        storeMessage(id, from, senderName, text);
        refresh();
      },
    }),
    [requests, customerRequests, employeeRequests, pendingCount, lastUpdated, refresh]
  );

  return <RequestsContext.Provider value={value}>{children}</RequestsContext.Provider>;
}

export function useRequests() {
  const ctx = useContext(RequestsContext);
  if (!ctx) throw new Error("useRequests must be used within RequestsProvider");
  return ctx;
}
