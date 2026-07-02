"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";
import type { ServiceCategory } from "@/lib/data/services";

interface CategoryShowcaseProps {
  category: ServiceCategory;
  index?: number;
}

export function CategoryShowcase({ category, index = 0 }: CategoryShowcaseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });
  const Icon = Icons[category.icon as keyof typeof Icons] as LucideIcon;

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/services/${category.slug}`}>
        <motion.div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="card-3d relative h-[440px] rounded-3xl overflow-hidden cursor-pointer group"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={category.cardImage}
            alt={category.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/50 to-[#0A1628]/10" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#1B3A6B]/40 to-[#0EA5E9]/20" />

          <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-[#0EA5E9]/40 transition-colors duration-500 pointer-events-none" />
          <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 glow-blue pointer-events-none" />

          <div className="absolute top-6 left-6 flex h-14 w-14 items-center justify-center rounded-2xl glass-card">
            {Icon && <Icon className="h-7 w-7 text-[#0EA5E9]" />}
          </div>

          <div className="absolute top-6 right-6 px-4 py-1.5 rounded-full glass-card text-white text-xs font-bold">
            {category.serviceCount} Services
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8" style={{ transform: "translateZ(20px)" }}>
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 group-hover:translate-x-1 transition-transform">
              {category.title}
            </h3>
            <p className="text-white/65 text-sm leading-relaxed mb-5 line-clamp-2">
              {category.shortDescription}
            </p>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-cta text-white text-sm font-bold shadow-lg group-hover:gap-3 transition-all">
              Explore
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
