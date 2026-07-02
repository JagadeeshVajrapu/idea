export type UserRole = "customer" | "admin" | "employee";

export interface AuthAccount {
  id: string;
  role: UserRole;
  email: string;
  password: string;
  name: string;
  phone?: string;
  employeeId?: string;
  title?: string;
}

export interface AuthSession {
  id: string;
  role: UserRole;
  email: string;
  name: string;
  phone?: string;
  employeeId?: string;
  title?: string;
}

export const AUTH_ACCOUNTS: AuthAccount[] = [
  {
    id: "cust-demo",
    role: "customer",
    email: "demo@rakshakconnect.com",
    password: "demo123",
    name: "Demo User",
    phone: "+91 98765 43210",
    title: "Facility Manager",
  },
  {
    id: "admin-1",
    role: "admin",
    email: "admin@rakshakconnect.com",
    password: "admin123",
    name: "Priya Sharma",
    title: "Operations Admin",
  },
  {
    id: "EMP-004",
    role: "employee",
    email: "sunita@rakshakconnect.com",
    password: "emp123",
    name: "Sunita Devi",
    phone: "+91 98200 11004",
    employeeId: "EMP-004",
    title: "Housekeeping Staff",
  },
  {
    id: "EMP-001",
    role: "employee",
    email: "amit@rakshakconnect.com",
    password: "emp123",
    name: "Amit Singh",
    phone: "+91 98200 11001",
    employeeId: "EMP-001",
    title: "Security Guard",
  },
  {
    id: "EMP-005",
    role: "employee",
    email: "vikram@rakshakconnect.com",
    password: "emp123",
    name: "Vikram Patel",
    phone: "+91 98200 11005",
    employeeId: "EMP-005",
    title: "Security Supervisor",
  },
];

export function authenticate(email: string, password: string): AuthSession | null {
  const account = AUTH_ACCOUNTS.find(
    (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
  );
  if (!account) return null;
  return {
    id: account.id,
    role: account.role,
    email: account.email,
    name: account.name,
    phone: account.phone,
    employeeId: account.employeeId,
    title: account.title,
  };
}

export function getDashboardPath(role: UserRole) {
  if (role === "admin") return "/admin";
  if (role === "employee") return "/employee";
  return "/dashboard";
}

/** Universal entry — redirects to the correct portal by role */
export const PORTAL_PATH = "/portal";

export const DEMO_LOGINS = AUTH_ACCOUNTS.map((a) => ({
  role: a.role,
  email: a.email,
  password: a.password,
  label: a.role === "customer" ? "Customer" : a.role === "admin" ? "Admin" : "Employee",
  name: a.name,
}));
