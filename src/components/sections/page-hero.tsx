"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WaveDivider } from "@/components/ui/wave-divider";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  badge?: string;
  children?: React.ReactNode;
}

export function PageHero({ title, subtitle, image, badge, children }: PageHeroProps) {
  return (
    <section className="relative pt-24 pb-0 overflow-hidden">
      <Image src={image} alt="" fill className="object-cover" priority />
      <div className="absolute inset-0 gradient-hero-premium opacity-[0.92]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,165,114,0.12),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          {badge && (
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4 px-3 py-1 rounded-full border border-[#C5A572]/40 bg-white/5">
              {badge}
            </span>
          )}
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight leading-tight">{title}</h1>
          {subtitle && <p className="text-lg text-white/75 leading-relaxed max-w-2xl">{subtitle}</p>}
          {children}
        </motion.div>
      </div>
      <WaveDivider className="relative text-[#F8FAFC]" />
    </section>
  );
}
