import type { ServiceItem } from "@/lib/data/services";

export type BillingPlan = "daily" | "monthly";

export interface BillingOption {
  plan: BillingPlan;
  label: string;
  price: string;
  description: string;
}

function parseAmount(value: string): number | null {
  const match = value.replace(/,/g, "").match(/₹([\d.]+)/);
  return match ? Number(match[1]) : null;
}

function formatInr(amount: number) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

/** Build day + monthly options from legacy startingFrom strings */
export function getServiceBillingOptions(service: ServiceItem): BillingOption[] {
  if (service.pricing?.length) return service.pricing;

  const from = service.startingFrom;

  if (from.toLowerCase().includes("custom")) {
    return [
      { plan: "daily", label: "Short-term / daily", price: "Custom quote", description: "Ideal for events, projects, or trial deployments" },
      { plan: "monthly", label: "Monthly contract", price: "Custom quote", description: "Best for ongoing operations with SLA" },
    ];
  }

  if (from.includes("/mo")) {
    const monthly = parseAmount(from);
    return [
      {
        plan: "monthly",
        label: "Monthly contract",
        price: from,
        description: "Dedicated team on a recurring monthly plan with supervisor support",
      },
      {
        plan: "daily",
        label: "Daily / short-term",
        price: monthly ? `${formatInr(monthly / 26)}/day` : "On request",
        description: "Flexible daily booking for temporary or surge requirements",
      },
    ];
  }

  if (from.includes("/day")) {
    const daily = parseAmount(from);
    return [
      {
        plan: "daily",
        label: "Per day",
        price: from,
        description: "Book for a single day or short-duration assignment",
      },
      {
        plan: "monthly",
        label: "Monthly contract",
        price: daily ? `${formatInr(daily * 26)}/mo` : "On request",
        description: "Convert to a monthly plan for long-term cost savings",
      },
    ];
  }

  if (from.includes("/visit")) {
    const visit = parseAmount(from);
    return [
      {
        plan: "daily",
        label: "Per visit",
        price: from,
        description: "One-time or on-demand service visit",
      },
      {
        plan: "monthly",
        label: "Monthly AMC",
        price: visit ? `${formatInr(visit * 8)}/mo` : "On request",
        description: "Annual maintenance-style monthly package",
      },
    ];
  }

  return [
    { plan: "monthly", label: "Monthly", price: from, description: "Standard monthly engagement" },
    { plan: "daily", label: "Daily", price: "On request", description: "Contact us for daily rates" },
  ];
}

export function getDisplayPrice(service: ServiceItem, plan?: BillingPlan) {
  const options = getServiceBillingOptions(service);
  if (plan) return options.find((o) => o.plan === plan)?.price ?? service.startingFrom;
  return options[0]?.price ?? service.startingFrom;
}

export const billingPlanLabels: Record<BillingPlan, string> = {
  daily: "Daily / short-term",
  monthly: "Monthly contract",
};
