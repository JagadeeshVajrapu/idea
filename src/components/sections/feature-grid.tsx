"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((f, i) => {
        const Icon = Icons[f.icon as keyof typeof Icons] as LucideIcon;
        return (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group p-6 rounded-2xl bg-white border border-[#E2E8F0] card-hover"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E3A5F] to-[#1D4ED8] mb-4 group-hover:scale-105 transition-transform">
              {Icon && <Icon className="h-5 w-5 text-white" />}
            </div>
            <h3 className="font-bold text-[#0F172A] mb-2">{f.title}</h3>
            <p className="text-sm text-[#64748B] leading-relaxed">{f.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
