"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative">
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#0F4C81] via-[#38BDF8] to-[#10B981] hidden md:block" />
      <div className="space-y-8">
        {items.map((item, index) => (
          <FadeIn key={item.year} delay={index * 0.1}>
            <div className="relative flex gap-6 md:gap-8">
              <motion.div
                className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F4C81] to-[#38BDF8] text-white font-bold text-sm shadow-lg shadow-[#0F4C81]/20"
                whileHover={{ scale: 1.1 }}
              >
                {item.year}
              </motion.div>
              <div className="flex-1 pt-2">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
