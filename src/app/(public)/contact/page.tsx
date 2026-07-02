"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, Clock } from "lucide-react";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeader } from "@/components/sections/section-header";
import { contactChannels } from "@/lib/data/content";
import { branchLocations } from "@/lib/data";
import { pageHeroImages } from "@/lib/media/images";
import { BRAND } from "@/lib/brand";

export default function ContactPage() {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = () => { toast.success("Message sent! Our team will respond within 24 hours."); reset(); };

  return (
    <>
      <PageHero
        image={pageHeroImages.contact}
        badge="Get in touch"
        title="Contact our team"
        subtitle="Speak with sales for enterprise contracts, reach support for active service requests, or send us a message — we respond within one business day."
      />

      <section className="py-16 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-3 gap-6">
          {contactChannels.map((ch, i) => {
            const Icon = Icons[ch.icon as keyof typeof Icons] as LucideIcon;
            return (
              <motion.div key={ch.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E3A5F] mb-4">
                  {Icon && <Icon className="h-5 w-5 text-white" />}
                </div>
                <h3 className="font-bold text-[#0F172A] mb-1">{ch.title}</h3>
                <p className="text-sm text-[#64748B] mb-3">{ch.detail}</p>
                <p className="text-sm font-semibold text-[#1E3A5F]">{ch.contact}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-16 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 bg-white rounded-2xl p-8 border border-[#E2E8F0] shadow-sm">
            <SectionHeader badge="Write to us" title="Send a message" subtitle="Share your service requirements, location, and timeline. Our operations team will prepare a tailored proposal." align="left" />
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 -mt-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><Label>Full name</Label><Input {...register("name")} placeholder="Your name" className="mt-1.5 h-12 rounded-xl" /></div>
                <div><Label>Company</Label><Input {...register("company")} placeholder="Organization" className="mt-1.5 h-12 rounded-xl" /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><Label>Email</Label><Input type="email" {...register("email")} className="mt-1.5 h-12 rounded-xl" /></div>
                <div><Label>Phone</Label><Input {...register("phone")} className="mt-1.5 h-12 rounded-xl" /></div>
              </div>
              <div><Label>Service interest</Label><Input {...register("service")} placeholder="e.g. Corporate security, 10 guards" className="mt-1.5 h-12 rounded-xl" /></div>
              <div><Label>Message</Label><Textarea {...register("message")} rows={4} placeholder="Location, headcount, schedule..." className="mt-1.5 rounded-xl" /></div>
              <Button type="submit" className="gradient-cta text-white border-0 h-11 font-semibold rounded-xl"><Send className="mr-2 h-4 w-4" />Send message</Button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1E3A5F] rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-4">Head office</h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />{BRAND.support}</li>
                <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />{BRAND.email}</li>
                <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />Andheri East, Mumbai 400069</li>
                <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" />Mon–Sat, 9 AM – 7 PM IST</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#0F172A] mb-4">Regional offices</h3>
              <div className="grid gap-3">
                {branchLocations.map((b) => (
                  <div key={b.city} className="bg-white rounded-xl p-4 border border-[#E2E8F0]">
                    <h4 className="font-bold text-[#1E3A5F] text-sm">{b.city}</h4>
                    <p className="text-xs text-[#64748B] mt-1">{b.address}</p>
                    <p className="text-xs font-medium text-[#0D9488] mt-1">{b.phone}</p>
                  </div>
                ))}
              </div>
            </div>
            <Button asChild variant="outline" className="w-full rounded-xl border-[#1E3A5F] text-[#1E3A5F] font-semibold">
              <Link href="/book">Book a service online</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
