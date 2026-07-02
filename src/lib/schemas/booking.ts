import { z } from "zod";

export const bookingSchema = z.object({
  category: z.string().min(1, "Please select a category"),
  service: z.string().min(1, "Please select a service"),
  billingPlan: z.enum(["daily", "monthly"], { message: "Please select a billing plan" }),
  city: z.string().min(2, "City is required"),
  address: z.string().min(5, "Address is required"),
  pincode: z.string().min(6, "Valid pincode required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  details: z.string().optional(),
  contactName: z.string().min(2, "Name is required"),
  contactPhone: z.string().min(10, "Valid phone required"),
  contactEmail: z.string().email("Valid email required"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

export const bookingSteps = [
  { id: 1, title: "Category", field: "category" as const },
  { id: 2, title: "Service", field: "service" as const },
  { id: 3, title: "Plan", field: "billingPlan" as const },
  { id: 4, title: "Location", fields: ["city", "address", "pincode"] as const },
  { id: 5, title: "Date", field: "date" as const },
  { id: 6, title: "Time", field: "time" as const },
  { id: 7, title: "Details", field: "details" as const },
  { id: 8, title: "Contact", fields: ["contactName", "contactPhone", "contactEmail"] as const },
  { id: 9, title: "Review", field: null },
];
