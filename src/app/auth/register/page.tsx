"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Logo } from "@/components/brand/logo";

const steps = ["Personal", "Contact", "Account", "Review"];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const router = useRouter();
  const { register, watch } = useForm();
  const data = watch();

  if (done) {
    return (
      <div className="min-h-screen bg-[#FAFBFE] flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="text-center bg-white rounded-3xl p-12 max-w-md w-full shadow-xl">
          <CheckCircle2 className="h-14 w-14 text-[#10B981] mx-auto mb-4" />
          <h2 className="text-2xl font-black mb-2">Account created</h2>
          <p className="text-[#64748B] text-sm mb-8">You can now sign in and book services.</p>
          <Button onClick={() => router.push("/auth/login")} className="w-full gradient-primary text-white border-0 h-12 font-bold rounded-xl">
            Sign in
          </Button>
        </motion.div>
      </div>
    );
  }

  const panels = [
    <div key="1" className="grid sm:grid-cols-2 gap-4">
      <div><Label>First name</Label><Input {...register("firstName")} className="mt-1.5 h-12 rounded-xl" /></div>
      <div><Label>Last name</Label><Input {...register("lastName")} className="mt-1.5 h-12 rounded-xl" /></div>
    </div>,
    <div key="2" className="space-y-4">
      <div><Label>Email</Label><Input type="email" {...register("email")} className="mt-1.5 h-12 rounded-xl" /></div>
      <div><Label>Phone</Label><Input {...register("phone")} className="mt-1.5 h-12 rounded-xl" /></div>
    </div>,
    <div key="3" className="space-y-4">
      <div><Label>Password</Label><Input type="password" {...register("password")} className="mt-1.5 h-12 rounded-xl" /></div>
      <div><Label>Confirm password</Label><Input type="password" {...register("confirm")} className="mt-1.5 h-12 rounded-xl" /></div>
    </div>,
    <div key="4" className="p-5 rounded-xl bg-[#F0F4FA] text-sm space-y-2">
      <p><span className="text-[#64748B]">Name:</span> {data.firstName} {data.lastName}</p>
      <p><span className="text-[#64748B]">Email:</span> {data.email}</p>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-[#FAFBFE] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8"><Link href="/"><Logo size="md" /></Link></div>
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h1 className="text-xl font-black text-center mb-1">Create account</h1>
          <p className="text-[#94A3B8] text-sm text-center mb-6">Step {step + 1} of 4</p>
          <Progress value={((step + 1) / 4) * 100} className="mb-8 h-1" />
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
              <p className="font-semibold text-[#0A1628] mb-4">{steps[step]}</p>
              {panels[step]}
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="rounded-xl"><ArrowLeft className="mr-1 h-4 w-4" />Back</Button>
            ) : <div />}
            <Button onClick={() => (step < 3 ? setStep(step + 1) : setDone(true))} className="gradient-primary text-white border-0 rounded-xl font-bold">
              {step === 3 ? "Create" : "Next"} <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="text-center text-sm text-[#94A3B8] mt-6">
          Have an account? <Link href="/auth/login" className="text-[#1B3A6B] font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
