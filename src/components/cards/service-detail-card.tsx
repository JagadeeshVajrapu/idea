"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/lib/data/services";

interface ServiceDetailCardProps {
  service: ServiceItem;
  categorySlug: string;
  index?: number;
}

export function ServiceDetailCard({ service, categorySlug, index = 0 }: ServiceDetailCardProps) {
  const bookUrl = `/book?category=${categorySlug}&service=${service.id}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <motion.article
        whileHover={{ y: -6 }}
        className="group relative bg-white rounded-3xl overflow-hidden border border-[#E8ECF4] shadow-[0_4px_24px_rgba(30,64,175,0.06)] hover:shadow-[0_20px_60px_rgba(30,64,175,0.14)] transition-all duration-500"
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <span className="text-white font-bold text-lg drop-shadow-lg">{service.title}</span>
            <span className="px-3 py-1 rounded-full bg-[#F97316] text-white text-xs font-bold shadow-lg">
              {service.startingFrom}
            </span>
          </div>
        </div>

        <div className="p-6">
          <p className="text-[#64748B] text-sm leading-relaxed mb-4">{service.description}</p>

          <ul className="space-y-2 mb-4">
            {service.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#0B1220]">
                <Check className="h-4 w-4 text-[#10B981] shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 text-xs text-[#64748B] mb-5">
            <MapPin className="h-3.5 w-3.5 text-[#1E40AF]" />
            {service.availability}
          </div>

          <Button asChild className="w-full gradient-cta text-white border-0 h-11 font-semibold shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:opacity-95 transition-all group/btn">
            <Link href={bookUrl}>
              Request Service
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-[#1E40AF]/20 transition-colors duration-500 pointer-events-none" />
      </motion.article>
    </motion.div>
  );
}
