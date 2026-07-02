export type RequestStatus =
  | "pending"
  | "approved"
  | "assigned"
  | "in-progress"
  | "completed"
  | "cancelled";

export type TimelineStep =
  | "submitted"
  | "reviewing"
  | "approved"
  | "assigned"
  | "in-progress"
  | "completed"
  | "cancelled";

export interface RequestMessage {
  id: string;
  from: "customer" | "admin" | "employee";
  senderName: string;
  text: string;
  createdAt: string;
}

export interface AssignedEmployee {
  id: string;
  name: string;
  role: string;
  phone: string;
  location: string;
}

export interface ServiceRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  service: string;
  serviceId: string;
  category: string;
  categorySlug: string;
  billingPlan: "daily" | "monthly";
  billingPrice: string;
  city: string;
  address: string;
  pincode: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  description: string;
  status: RequestStatus;
  timeline: TimelineStep[];
  messages: RequestMessage[];
  assignedEmployee?: AssignedEmployee;
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  location: string;
  phone: string;
  status: "Active" | "On Leave";
  category: string;
}

export const DEMO_CUSTOMER = {
  email: "demo@rakshakconnect.com",
  name: "Demo User",
  phone: "+91 98765 43210",
};
