"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";
import { trustBadges } from "@/lib/brand";

export function TrustMarquee() {
  const items = [...trustBadges, ...trustBadges];
  return (
    <div className="overflow-hidden bg-[#0A1628] py-3.5">
      <div className="flex animate-marquee-trust whitespace-nowrap">
        {items.map((b, i) => {
          const Icon = Icons[b.icon as keyof typeof Icons] as LucideIcon;
          return (
            <span key={`${b.text}-${i}`} className="inline-flex items-center gap-2 mx-8 text-white/80 text-sm font-medium">
              {Icon && <Icon className="h-4 w-4 text-[#10B981]" />}
              {b.text}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function TrustBadges({ className = "" }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {trustBadges.map((b, i) => {
        const Icon = Icons[b.icon as keyof typeof Icons] as LucideIcon;
        return (
          <motion.div
            key={b.text}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3, scale: 1.03 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl glass-card text-sm font-semibold text-[#0A1628]"
          >
            {Icon && <Icon className="h-4 w-4 text-[#10B981]" />}
            {b.text}
          </motion.div>
        );
      })}
    </div>
  );
}

import { cn } from "@/lib/utils";
