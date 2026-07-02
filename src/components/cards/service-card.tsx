"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Calendar, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/lib/data/services";
import { getCategoryAccent } from "@/lib/category-colors";
import { getServiceBillingOptions } from "@/lib/service-pricing";

interface ServiceCardProps {
  service: ServiceItem;
  categorySlug: string;
  categoryId: string;
  index?: number;
}

export function ServiceCard({ service, categorySlug, categoryId, index = 0 }: ServiceCardProps) {
  const accent = getCategoryAccent(categoryId);
  const billing = getServiceBillingOptions(service);
  const daily = billing.find((b) => b.plan === "daily");
  const monthly = billing.find((b) => b.plan === "monthly");

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width:768px) 100vw, 380px"
          loading={index < 3 ? "eager" : "lazy"}
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-base font-bold text-[#0F172A] leading-snug mb-2">{service.title}</h3>

        <div className="flex flex-wrap gap-2 mb-3">
          {daily && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]">
              <Calendar className="h-3 w-3" />
              {daily.price}
            </span>
          )}
          {monthly && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg border" style={{ backgroundColor: accent.light, color: accent.text, borderColor: accent.border }}>
              <CalendarDays className="h-3 w-3" />
              {monthly.price}
            </span>
          )}
        </div>

        <p className="text-sm text-[#64748B] leading-relaxed mb-3 line-clamp-2">{service.description}</p>

        <ul className="space-y-1 mb-4">
          {service.features.slice(0, 2).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs text-[#475569]">
              <Check className="h-3.5 w-3.5 shrink-0" style={{ color: accent.bg }} />
              {f}
            </li>
          ))}
        </ul>

        <Button asChild className="w-full gradient-cta text-white border-0 h-10 font-semibold rounded-xl mt-auto">
          <Link href={`/book?category=${categorySlug}&service=${service.id}`}>
            Book now
            <ArrowRight className="ml-2 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </motion.article>
  );
}
