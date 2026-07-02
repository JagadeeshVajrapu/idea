"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Shield, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/brand/logo";
import { useAuth } from "@/context/auth-context";
import { getDashboardPath, DEMO_LOGINS } from "@/lib/auth/accounts";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const roleIcons = {
  customer: User,
  admin: Shield,
  employee: Briefcase,
};

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [activeRole, setActiveRole] = useState<"customer" | "admin" | "employee">("customer");
  const router = useRouter();
  const { login, session, isLoading } = useAuth();
  const { register, handleSubmit, setValue } = useForm({
    defaultValues: { email: "demo@rakshakconnect.com", password: "demo123" },
  });

  useEffect(() => {
    if (!isLoading && session) {
      router.replace(getDashboardPath(session.role));
    }
  }, [session, isLoading, router]);

  const fillDemo = (role: "customer" | "admin" | "employee") => {
    const account = DEMO_LOGINS.find((a) => a.role === role);
    if (!account) return;
    setActiveRole(role);
    setValue("email", account.email);
    setValue("password", account.password);
  };

  const onSubmit = (data: { email: string; password: string }) => {
    const user = login(data.email, data.password);
    if (!user) {
      toast.error("Invalid email or password");
      return;
    }
    toast.success(`Welcome, ${user.name}`);
    router.push(getDashboardPath(user.role));
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-6">
      <Image
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
        alt=""
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 gradient-hero-premium opacity-90 backdrop-blur-sm" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-[440px]"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10">
          <div className="flex justify-center mb-6">
            <Link href="/"><Logo size="md" /></Link>
          </div>

          <h1 className="text-2xl font-black text-[#0F172A] text-center mb-1">Sign in</h1>
          <p className="text-[#94A3B8] text-sm text-center mb-6">Customer · Employee · Admin portals</p>

          {/* Quick role selection */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {(["customer", "admin", "employee"] as const).map((role) => {
              const Icon = roleIcons[role];
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => fillDemo(role)}
                  className={cn(
                    "flex flex-col items-center gap-1 p-3 rounded-xl border-2 text-xs font-semibold transition-all capitalize",
                    activeRole === role
                      ? "border-[#1E3A5F] bg-[#EFF6FF] text-[#1E3A5F]"
                      : "border-[#E2E8F0] text-[#64748B] hover:border-[#CBD5E1]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {role}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label className="text-[#475569]">Email</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                <Input type="email" {...register("email")} className="pl-10 h-12 rounded-xl border-[#E2E8F0]" />
              </div>
            </div>

            <div>
              <Label className="text-[#475569]">Password</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                <Input
                  type={show ? "text" : "password"}
                  {...register("password")}
                  className="pl-10 pr-10 h-12 rounded-xl border-[#E2E8F0]"
                />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full gradient-primary text-white border-0 h-12 rounded-xl font-bold mt-2">
              Sign in <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#64748B] space-y-1">
            <p className="font-bold text-[#0F172A] mb-2">Demo credentials</p>
            <p><span className="font-medium">Customer:</span> demo@rakshakconnect.com / demo123</p>
            <p><span className="font-medium">Admin:</span> admin@rakshakconnect.com / admin123</p>
            <p><span className="font-medium">Employee:</span> sunita@rakshakconnect.com / emp123</p>
          </div>
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="text-sm text-white/60 hover:text-white">← Back to home</Link>
        </p>
      </motion.div>
    </div>
  );
}
