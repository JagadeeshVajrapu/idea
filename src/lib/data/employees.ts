import type { Employee } from "@/lib/types/requests";

export const employees: Employee[] = [
  { id: "EMP-001", name: "Amit Singh", role: "Security Guard", location: "Mumbai", phone: "+91 98200 11001", status: "Active", category: "security" },
  { id: "EMP-002", name: "Priya Nair", role: "Housekeeping Supervisor", location: "Bangalore", phone: "+91 98200 11002", status: "Active", category: "housekeeping" },
  { id: "EMP-003", name: "Ravi Sharma", role: "Facility Technician", location: "Delhi", phone: "+91 98200 11003", status: "On Leave", category: "technical" },
  { id: "EMP-004", name: "Sunita Devi", role: "Housekeeping Staff", location: "Chennai", phone: "+91 98200 11004", status: "Active", category: "housekeeping" },
  { id: "EMP-005", name: "Vikram Patel", role: "Security Supervisor", location: "Hyderabad", phone: "+91 98200 11005", status: "Active", category: "security" },
  { id: "EMP-006", name: "Kavita Joshi", role: "Admin / Reception Staff", location: "Pune", phone: "+91 98200 11006", status: "Active", category: "staffing" },
  { id: "EMP-007", name: "Rajesh Kumar", role: "Skilled Labor Lead", location: "Mumbai", phone: "+91 98200 11007", status: "Active", category: "manpower" },
  { id: "EMP-008", name: "Meera Iyer", role: "Lady Security Guard", location: "Bangalore", phone: "+91 98200 11008", status: "Active", category: "security" },
  { id: "EMP-009", name: "Suresh Reddy", role: "Electrician", location: "Hyderabad", phone: "+91 98200 11009", status: "Active", category: "technical" },
  { id: "EMP-010", name: "Anita Verma", role: "Facility Manager", location: "Delhi", phone: "+91 98200 11010", status: "Active", category: "facility" },
];

export function getEmployeeById(id: string) {
  return employees.find((e) => e.id === id);
}

export function categoryIdFromSlug(slug: string) {
  const map: Record<string, string> = {
    "security-services": "security",
    housekeeping: "housekeeping",
    "manpower-supply": "manpower",
    "technical-services": "technical",
    "facility-management": "facility",
    "corporate-staffing": "staffing",
  };
  return map[slug] ?? "any";
}

export function getActiveEmployeesForCategory(categoryId: string) {
  return employees.filter((e) => e.status === "Active" && (e.category === categoryId || categoryId === "any"));
}

/** Active employees matched to a service category, with fallback to full active roster */
export function getEmployeesForRequest(categorySlug: string) {
  const categoryId = categoryIdFromSlug(categorySlug);
  const active = employees.filter((e) => e.status === "Active");

  const matched = active.filter(
    (e) =>
      categoryId === "any" ||
      e.category === categoryId ||
      e.category === "facility" ||
      categoryId === "facility"
  );

  return matched.length > 0 ? matched : active;
}
