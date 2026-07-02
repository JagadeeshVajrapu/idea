"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Step {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {steps.map((item, i) => {
        const Icon = Icons[item.icon as keyof typeof Icons] as LucideIcon;
        return (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="relative bg-white rounded-2xl p-6 border border-[#E2E8F0] card-hover"
          >
            <span className="text-xs font-bold text-[#C5A572] tracking-widest">{item.step}</span>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E3A5F]/8 mt-3 mb-4">
              {Icon && <Icon className="h-5 w-5 text-[#1E3A5F]" />}
            </div>
            <h3 className="font-bold text-[#0F172A] mb-2">{item.title}</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
