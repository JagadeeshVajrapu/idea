import type { ServiceRequest, RequestMessage, TimelineStep, RequestStatus } from "@/lib/types/requests";
import { DEMO_CUSTOMER } from "@/lib/types/requests";

const STORAGE_KEY = "rakshak-connect-requests";

function now() {
  return new Date().toISOString();
}

function msgId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function requestId() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `RC-${new Date().getFullYear()}-${n}`;
}

function seedRequests(): ServiceRequest[] {
  const t = now();
  return [
    {
      id: "RC-2025-1001",
      customerName: "Rajesh Kumar",
      customerEmail: "rajesh@tcs.com",
      customerPhone: "+91 98765 11111",
      service: "Corporate Security",
      serviceId: "corporate-security",
      category: "Security Services",
      categorySlug: "security-services",
      billingPlan: "monthly",
      billingPrice: "₹25,000/mo",
      city: "Mumbai",
      address: "Bandra Kurla Complex",
      pincode: "400051",
      location: "Mumbai",
      preferredDate: "2025-07-05",
      preferredTime: "09:00",
      description: "24/7 security for corporate office — 4 guards",
      status: "pending",
      timeline: ["submitted", "reviewing"],
      messages: [
        { id: msgId(), from: "admin", senderName: "Operations Team", text: "We received your request and are reviewing guard availability.", createdAt: t },
      ],
      createdAt: t,
      updatedAt: t,
    },
    {
      id: "RC-2025-1002",
      customerName: DEMO_CUSTOMER.name,
      customerEmail: DEMO_CUSTOMER.email,
      customerPhone: DEMO_CUSTOMER.phone,
      service: "Office Cleaning",
      serviceId: "office-cleaning",
      category: "Housekeeping",
      categorySlug: "housekeeping",
      billingPlan: "monthly",
      billingPrice: "₹12,000/mo",
      city: "Mumbai",
      address: "Andheri East",
      pincode: "400069",
      location: "Mumbai",
      preferredDate: "2025-06-30",
      preferredTime: "08:00",
      description: "Daily cleaning for 5-floor building",
      status: "assigned",
      timeline: ["submitted", "reviewing", "approved", "assigned"],
      assignedEmployee: {
        id: "EMP-004",
        name: "Sunita Devi",
        role: "Housekeeping Staff",
        phone: "+91 98200 11004",
        location: "Chennai",
      },
      messages: [
        { id: msgId(), from: "admin", senderName: "Priya (Account Manager)", text: "Your request is approved. Assigning housekeeping team.", createdAt: t },
        { id: msgId(), from: "admin", senderName: "Operations Team", text: "Sunita Devi has been assigned as lead for your site. She will report on 30 Jun at 8 AM.", createdAt: t },
      ],
      createdAt: t,
      updatedAt: t,
    },
  ];
}

export function loadRequests(): ServiceRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = seedRequests();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as ServiceRequest[];
  } catch {
    return seedRequests();
  }
}

export function saveRequests(requests: ServiceRequest[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  window.dispatchEvent(new CustomEvent("requests-updated"));
}

export function createRequest(
  data: Omit<ServiceRequest, "id" | "status" | "timeline" | "messages" | "createdAt" | "updatedAt" | "location"> & { location?: string }
): ServiceRequest {
  const ts = now();
  const request: ServiceRequest = {
    ...data,
    id: requestId(),
    location: data.location ?? data.city,
    status: "pending",
    timeline: ["submitted", "reviewing"],
    messages: [
      {
        id: msgId(),
        from: "customer",
        senderName: data.customerName,
        text: `New booking submitted for ${data.service} (${data.billingPlan} plan).`,
        createdAt: ts,
      },
      {
        id: msgId(),
        from: "admin",
        senderName: "Rakshak Connect",
        text: "Thank you! Your request is under review. Our team will respond shortly.",
        createdAt: ts,
      },
    ],
    createdAt: ts,
    updatedAt: ts,
  };
  const all = loadRequests();
  all.unshift(request);
  saveRequests(all);
  return request;
}

function patchRequest(id: string, patch: Partial<ServiceRequest>) {
  const all = loadRequests();
  const idx = all.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...patch, updatedAt: now() };
  saveRequests(all);
  return all[idx];
}

function pushTimeline(current: TimelineStep[], step: TimelineStep): TimelineStep[] {
  if (current.includes(step)) return current;
  return [...current, step];
}

function addMessageToRequest(id: string, message: Omit<RequestMessage, "id" | "createdAt">) {
  const all = loadRequests();
  const idx = all.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const messages = [
    ...all[idx].messages,
    { ...message, id: msgId(), createdAt: now() },
  ];
  all[idx] = { ...all[idx], messages, updatedAt: now() };
  saveRequests(all);
  return all[idx];
}

export function approveRequest(id: string, adminMessage?: string) {
  const req = loadRequests().find((r) => r.id === id);
  if (!req) return null;
  return patchRequest(id, {
    status: "approved",
    timeline: pushTimeline(req.timeline, "approved"),
    ...(adminMessage
      ? {
          messages: [
            ...req.messages,
            { id: msgId(), from: "admin" as const, senderName: "Operations Team", text: adminMessage, createdAt: now() },
          ],
        }
      : {}),
  });
}

export function assignEmployeeToRequest(
  id: string,
  employee: ServiceRequest["assignedEmployee"],
  adminMessage: string
) {
  const req = loadRequests().find((r) => r.id === id);
  if (!req || !employee) return null;
  if (req.status === "completed" || req.status === "cancelled") return null;

  const timeline = pushTimeline(pushTimeline(req.timeline, "approved"), "assigned");
  const messages = [
    ...req.messages,
    {
      id: msgId(),
      from: "admin" as const,
      senderName: "Operations Team",
      text: adminMessage,
      createdAt: now(),
    },
  ];
  return patchRequest(id, {
    status: "assigned",
    assignedEmployee: employee,
    timeline,
    messages,
  });
}

export function startRequest(
  id: string,
  options?: { from?: "admin" | "employee"; senderName?: string; message?: string }
) {
  const req = loadRequests().find((r) => r.id === id);
  if (!req || req.status !== "assigned") return null;

  const messages = options?.message
    ? [
        ...req.messages,
        {
          id: msgId(),
          from: (options.from ?? "admin") as "admin" | "employee",
          senderName: options.senderName ?? "Operations Team",
          text: options.message,
          createdAt: now(),
        },
      ]
    : req.messages;

  return patchRequest(id, {
    status: "in-progress",
    timeline: pushTimeline(req.timeline, "in-progress"),
    messages,
  });
}

export function completeRequest(
  id: string,
  options?: { message?: string; from?: "admin" | "employee"; senderName?: string }
) {
  const req = loadRequests().find((r) => r.id === id);
  if (!req || (req.status !== "in-progress" && req.status !== "assigned")) return null;

  const timeline = pushTimeline(
    req.timeline.includes("in-progress") ? req.timeline : pushTimeline(req.timeline, "in-progress"),
    "completed"
  );

  const messages = options?.message
    ? [
        ...req.messages,
        {
          id: msgId(),
          from: (options.from ?? "admin") as "admin" | "employee",
          senderName: options.senderName ?? "Operations Team",
          text: options.message,
          createdAt: now(),
        },
      ]
    : req.messages;

  return patchRequest(id, {
    status: "completed",
    timeline,
    messages,
  });
}

export function cancelRequest(id: string, by: "customer" | "admin", reason?: string) {
  const req = loadRequests().find((r) => r.id === id);
  if (!req) return null;
  const messages = reason
    ? [...req.messages, { id: msgId(), from: by, senderName: by === "admin" ? "Operations Team" : req.customerName, text: reason, createdAt: now() }]
    : req.messages;
  return patchRequest(id, {
    status: "cancelled",
    timeline: [...req.timeline.filter((s) => s !== "cancelled"), "cancelled"],
    messages,
  });
}

export function sendRequestMessage(id: string, from: "customer" | "admin" | "employee", senderName: string, text: string) {
  return addMessageToRequest(id, { from, senderName, text });
}


export function filterEmployeeRequests(requests: ServiceRequest[], employeeId: string) {
  return requests.filter((r) => r.assignedEmployee?.id === employeeId);
}

export function filterCustomerRequests(requests: ServiceRequest[], email: string) {
  return requests.filter((r) => r.customerEmail.toLowerCase() === email.toLowerCase());
}

export function countPending(requests: ServiceRequest[]) {
  return requests.filter((r) => r.status === "pending").length;
}
