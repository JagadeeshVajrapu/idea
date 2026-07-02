"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, MapPin, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/lib/data/services";

const responseTimes = ["15 min", "30 min", "1 hour", "2 hours", "Same day"];

interface PremiumServiceCardProps {
  service: ServiceItem;
  categorySlug: string;
  index?: number;
}

export function PremiumServiceCard({ service, categorySlug, index = 0 }: PremiumServiceCardProps) {
  const responseTime = responseTimes[index % responseTimes.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-[#1B3A6B]/8 shadow-[0_8px_40px_rgba(27,58,107,0.08)] hover:shadow-[0_24px_60px_rgba(27,58,107,0.16)] transition-all duration-500"
    >
      <div className="relative h-60 overflow-hidden">
        <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="400px" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 rounded-full bg-[#10B981] text-white text-xs font-bold flex items-center gap-1">
            <Zap className="h-3 w-3" /> Available
          </span>
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass-card text-xs font-bold text-[#F97316]">
          {service.startingFrom}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-black text-white drop-shadow-lg">{service.title}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-[#64748B] text-sm leading-relaxed mb-4">{service.description}</p>
        <ul className="space-y-2 mb-4">
          {service.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-[#0A1628]">
              <Check className="h-4 w-4 text-[#10B981] shrink-0" />
              {f}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between text-xs text-[#64748B] mb-5 pb-5 border-b border-[#1B3A6B]/8">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-[#0EA5E9]" />{service.availability}</span>
          <span className="flex items-center gap-1 font-semibold text-[#10B981]"><Clock className="h-3.5 w-3.5" />~{responseTime}</span>
        </div>
        <Button asChild className="w-full gradient-cta text-white border-0 h-12 font-bold group/btn">
          <Link href={`/book?category=${categorySlug}&service=${service.id}`}>
            Request Service
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>

      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#0EA5E9]/30 transition-colors pointer-events-none" />
    </motion.article>
  );
}
