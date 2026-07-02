"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";
import { fastResponseBadges } from "@/lib/data/services";

export function FastResponseBanner() {
  const items = [...fastResponseBadges, ...fastResponseBadges];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#1E40AF] py-3">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((badge, i) => {
          const Icon = Icons[badge.icon as keyof typeof Icons] as LucideIcon;
          return (
            <span
              key={`${badge.text}-${i}`}
              className="inline-flex items-center gap-2 mx-6 text-white/90 text-sm font-medium"
            >
              {Icon && <Icon className="h-4 w-4 text-[#FDBA74]" />}
              {badge.text}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function FastResponseBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {fastResponseBadges.map((badge, i) => {
        const Icon = Icons[badge.icon as keyof typeof Icons] as LucideIcon;
        return (
          <motion.div
            key={badge.text}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8ECF4] shadow-sm text-sm font-medium text-[#0B1220] hover:shadow-md hover:border-[#1E40AF]/20 transition-all cursor-default"
          >
            {Icon && <Icon className="h-4 w-4 text-[#F97316]" />}
            {badge.text}
          </motion.div>
        );
      })}
    </div>
  );
}
