# Rakshak Connect

Premium workforce service-booking platform — Next.js demo with role-based portals and real-time request tracking (localStorage sync).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Accounts

Sign in at [/auth/login](http://localhost:3000/auth/login). Use the role tabs to auto-fill credentials.

| Role | Email | Password | Portal |
|------|-------|----------|--------|
| **Customer** | `demo@rakshakconnect.com` | `demo123` | `/dashboard` |
| **Admin** | `admin@rakshakconnect.com` | `admin123` | `/admin` |
| **Employee** | `sunita@rakshakconnect.com` | `emp123` | `/employee` |
| **Employee** | `amit@rakshakconnect.com` | `emp123` | `/employee` |
| **Employee** | `vikram@rakshakconnect.com` | `emp123` | `/employee` |

## Real-Time Request Flow

1. **Customer** — Book a service at `/book` or view existing requests at `/dashboard/requests`
2. **Admin** — Review pending requests at `/admin/requests`, approve, assign an employee, and message the customer
3. **Employee** — See assigned jobs at `/employee/assignments`, start/complete work, and chat with the customer

Updates sync across browser tabs every 3 seconds via localStorage (demo real-time behavior).

## Tech Stack

- Next.js 16 · TypeScript · Tailwind CSS v4
- Shadcn UI · Framer Motion · React Hook Form · Zod
- Recharts for dashboard analytics

## Project Structure

```
src/
├── app/
│   ├── auth/login/       # Role-based sign in
│   ├── book/             # 9-step booking wizard
│   ├── dashboard/        # Customer portal (protected)
│   ├── admin/            # Operations portal (protected)
│   └── employee/         # Field staff portal (protected)
├── context/
│   ├── auth-context.tsx  # Session management
│   └── requests-context.tsx  # Shared requests + live sync
└── lib/
    ├── auth/accounts.ts  # Demo credentials
    └── store/requests-store.ts  # Request CRUD
```
