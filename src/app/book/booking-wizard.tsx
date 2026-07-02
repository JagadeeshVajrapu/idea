"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, Calendar, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Logo } from "@/components/brand/logo";
import { bookingSchema, bookingSteps, type BookingFormData } from "@/lib/schemas/booking";
import { serviceCategories, getCategoryBySlug, getServiceById } from "@/lib/data/services";
import { getCategoryAccent } from "@/lib/category-colors";
import { getServiceBillingOptions, billingPlanLabels } from "@/lib/service-pricing";
import { useRequests } from "@/context/requests-context";
import { useAuth } from "@/context/auth-context";
import { getDashboardPath, PORTAL_PATH } from "@/lib/auth/accounts";
import { DEMO_CUSTOMER } from "@/lib/types/requests";
import { cn } from "@/lib/utils";

const TOTAL_STEPS = 9;
const stepLabels = ["Category", "Service", "Plan", "Location", "Date", "Time", "Details", "Contact", "Confirm"];

export default function BookingWizard() {
  const searchParams = useSearchParams();
  const { createRequest } = useRequests();
  const { session } = useAuth();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [confirmedId, setConfirmedId] = useState("");

  const { register, handleSubmit, watch, setValue, trigger } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      category: searchParams.get("category") || "",
      service: searchParams.get("service") || "",
      billingPlan: "monthly",
      city: "", address: "", pincode: "", date: "", time: "",
      details: "",
      contactName: session?.name ?? "Demo User",
      contactPhone: session?.phone ?? "+91 98765 43210",
      contactEmail: session?.email ?? "demo@rakshakconnect.com",
    },
  });

  const data = watch();
  const category = getCategoryBySlug(data.category);
  const service = data.category && data.service ? getServiceById(data.category, data.service) : null;
  const billingOptions = service ? getServiceBillingOptions(service) : [];
  const selectedBilling = billingOptions.find((b) => b.plan === data.billingPlan);
  const trackHref =
    session?.role === "customer"
      ? "/dashboard/requests"
      : session
        ? getDashboardPath(session.role)
        : PORTAL_PATH;

  useEffect(() => {
    const c = searchParams.get("category");
    const s = searchParams.get("service");
    if (c) setValue("category", c);
    if (s) {
      setValue("service", s);
      const svc = getServiceById(c || "", s);
      if (svc) setValue("billingPlan", getServiceBillingOptions(svc)[0].plan);
    }
  }, [searchParams, setValue]);

  const go = async (next: number) => {
    if (next > step) {
      const cur = bookingSteps[step];
      const fields = cur.fields ? [...cur.fields] : cur.field ? [cur.field] : [];
      if (fields.length && !(await trigger(fields as (keyof BookingFormData)[]))) return;
    }
    setStep(next);
  };

  if (done) {
    return (
      <div className="min-h-screen gradient-mesh flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl shadow-xl p-10 max-w-sm w-full text-center border border-[#E2E8F0]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full gradient-primary mx-auto mb-5">
            <CheckCircle2 className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-xl font-bold text-[#0F172A] mb-1">Booking confirmed</h2>
          <p className="font-mono text-lg font-bold text-[#1E3A5F] mb-2">{confirmedId}</p>
          {selectedBilling && (
            <p className="text-sm text-[#64748B] mb-6">{billingPlanLabels[selectedBilling.plan]} · {selectedBilling.price}</p>
          )}
          <div className="grid gap-2">
            <Button asChild className="gradient-gold text-[#0F172A] border-0 h-11 font-semibold rounded-xl">
              <Link href={trackHref} prefetch>Track request</Link>
            </Button>
            <Button variant="outline" asChild className="h-11 rounded-xl border-[#E2E8F0]">
              <Link href="/">Home</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen gradient-mesh">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-2xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm text-[#64748B] hover:text-[#1E3A5F]">
            <ChevronLeft className="h-4 w-4" /> Back
          </Link>
          <Logo size="sm" showText={false} />
          <span className="text-sm font-medium text-[#64748B]">{step + 1}/{TOTAL_STEPS}</span>
        </div>
        <div className="h-1 bg-[#F1F5F9]">
          <div className="h-full gradient-primary transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-8 pb-16">
        <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Book your service</h1>
        <p className="text-[#64748B] text-sm mb-8">{stepLabels[step]}</p>

        {service && category && (
          <div className="flex gap-4 p-4 bg-white rounded-2xl border border-[#E2E8F0] mb-8">
            <div className="relative h-16 w-16 rounded-xl overflow-hidden shrink-0">
              <Image src={service.image} alt="" fill className="object-cover" sizes="64px" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-[#0F172A] truncate">{service.title}</p>
              <p className="text-xs text-[#64748B]">{category.title}</p>
              {selectedBilling ? (
                <p className="text-sm font-bold text-[#1E3A5F] mt-0.5">{selectedBilling.price} · {billingPlanLabels[selectedBilling.plan]}</p>
              ) : (
                <p className="text-xs text-[#94A3B8] mt-0.5">Select daily or monthly plan</p>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit((formData) => {
          if (!service || !category || !selectedBilling) return;
          const req = createRequest({
            customerName: formData.contactName,
            customerEmail: formData.contactEmail || session?.email || DEMO_CUSTOMER.email,
            customerPhone: formData.contactPhone,
            service: service.title,
            serviceId: service.id,
            category: category.title,
            categorySlug: category.slug,
            billingPlan: formData.billingPlan,
            billingPrice: selectedBilling.price,
            city: formData.city,
            address: formData.address,
            pincode: formData.pincode,
            preferredDate: formData.date,
            preferredTime: formData.time,
            description: formData.details || `${service.title} — ${billingPlanLabels[formData.billingPlan]} booking`,
          });
          setConfirmedId(req.id);
          setDone(true);
        })}>
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {step === 0 && (
                  <div className="grid grid-cols-2 gap-3">
                    {serviceCategories.map((cat) => {
                      const accent = getCategoryAccent(cat.id);
                      const selected = data.category === cat.slug;
                      return (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => { setValue("category", cat.slug); setValue("service", ""); setValue("billingPlan", "monthly"); }}
                          className={cn(
                            "rounded-xl overflow-hidden border-2 text-left transition-all",
                            selected ? "border-[#1E3A5F] ring-2 ring-[#1E3A5F]/20" : "border-[#E2E8F0] hover:border-[#CBD5E1]"
                          )}
                        >
                          <div className="relative aspect-[3/2]">
                            <Image src={cat.cardImage} alt={cat.title} fill className="object-cover" sizes="200px" />
                          </div>
                          <p className="p-2.5 text-sm font-semibold text-[#0F172A]" style={selected ? { color: accent.text } : {}}>
                            {cat.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === 1 && category && (
                  <div className="space-y-2">
                    {category.services.map((svc) => {
                      const opts = getServiceBillingOptions(svc);
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            setValue("service", svc.id);
                            setValue("billingPlan", getServiceBillingOptions(svc)[0].plan);
                          }}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all",
                            data.service === svc.id ? "border-[#1E3A5F] bg-[#EFF6FF]" : "border-[#E2E8F0] hover:border-[#CBD5E1]"
                          )}
                        >
                          <div className="relative h-14 w-14 rounded-lg overflow-hidden shrink-0">
                            <Image src={svc.image} alt="" fill className="object-cover" sizes="56px" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-[#0F172A] text-sm">{svc.title}</p>
                            <p className="text-xs text-[#64748B] mt-0.5">{opts.map((o) => o.price).join(" · ")}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === 2 && service && (
                  <div className="space-y-3">
                    <p className="text-sm text-[#64748B] mb-4">Choose daily for short-term needs, or monthly for ongoing contracts.</p>
                    {billingOptions.map((opt) => {
                      const selected = data.billingPlan === opt.plan;
                      const Icon = opt.plan === "daily" ? Calendar : CalendarDays;
                      return (
                        <button
                          key={opt.plan}
                          type="button"
                          onClick={() => setValue("billingPlan", opt.plan)}
                          className={cn(
                            "w-full p-4 rounded-xl border-2 text-left transition-all",
                            selected ? "border-[#1E3A5F] bg-[#EFF6FF]" : "border-[#E2E8F0] hover:border-[#CBD5E1]"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", selected ? "bg-[#1E3A5F] text-white" : "bg-[#F1F5F9] text-[#64748B]")}>
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-bold text-[#0F172A]">{billingPlanLabels[opt.plan]}</p>
                              <p className="text-lg font-bold text-[#1E3A5F] mt-0.5">{opt.price}</p>
                              <p className="text-xs text-[#64748B] mt-1">{opt.description}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div><Label>City</Label><Input {...register("city")} placeholder="Mumbai" className="mt-1.5 h-11 rounded-xl" /></div>
                    <div><Label>Address</Label><Input {...register("address")} className="mt-1.5 h-11 rounded-xl" /></div>
                    <div><Label>Pincode</Label><Input {...register("pincode")} className="mt-1.5 h-11 rounded-xl" /></div>
                  </div>
                )}
                {step === 4 && <div><Label>Date</Label><Input type="date" {...register("date")} className="mt-1.5 h-11 rounded-xl" /></div>}
                {step === 5 && <div><Label>Time</Label><Input type="time" {...register("time")} className="mt-1.5 h-11 rounded-xl" /></div>}
                {step === 6 && <div><Label>Notes (optional)</Label><Textarea {...register("details")} rows={4} className="mt-1.5 rounded-xl" placeholder="Headcount, shift timing, compliance needs..." /></div>}
                {step === 7 && (
                  <div className="space-y-4">
                    <div><Label>Name</Label><Input {...register("contactName")} className="mt-1.5 h-11 rounded-xl" /></div>
                    <div><Label>Phone</Label><Input {...register("contactPhone")} className="mt-1.5 h-11 rounded-xl" /></div>
                    <div><Label>Email</Label><Input type="email" {...register("contactEmail")} className="mt-1.5 h-11 rounded-xl" /></div>
                  </div>
                )}
                {step === 8 && (
                  <div className="space-y-3 text-sm">
                    {[
                      ["Service", service?.title],
                      ["Plan", selectedBilling ? `${billingPlanLabels[selectedBilling.plan]} (${selectedBilling.price})` : ""],
                      ["Location", `${data.city}, ${data.address}`],
                      ["When", `${data.date} · ${data.time}`],
                      ["Contact", data.contactName],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between py-2 border-b border-[#F1F5F9] last:border-0 gap-4">
                        <span className="text-[#64748B] shrink-0">{k}</span>
                        <span className="font-medium text-[#0F172A] text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-6">
            {step > 0 ? (
              <Button type="button" variant="outline" onClick={() => go(step - 1)} className="rounded-xl border-[#E2E8F0]">
                <ArrowLeft className="mr-1 h-4 w-4" /> Back
              </Button>
            ) : <div />}
            {step < 8 ? (
              <Button type="button" onClick={() => go(step + 1)} className="gradient-primary text-white border-0 rounded-xl font-semibold px-6">
                Continue <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" className="gradient-gold text-[#0F172A] border-0 rounded-xl font-semibold px-6">
                Confirm booking
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
