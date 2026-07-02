"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";
import * as Icons from "lucide-react";
import type { ServiceCategory } from "@/lib/data/services";
import { getCategoryAccent } from "@/lib/category-colors";

interface CategoryCardProps {
  category: ServiceCategory;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const Icon = Icons[category.icon as keyof typeof Icons] as LucideIcon;
  const accent = getCategoryAccent(category.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link href={`/services/${category.slug}`} className="block group">
        <article className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] card-hover hover:border-[#CBD5E1]">
          {/* Image only — no text overlay */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={category.cardImage}
              alt={category.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width:768px) 100vw, 400px"
            />
          </div>

          {/* Content below image */}
          <div className="p-5 sm:p-6" style={{ borderTop: `3px solid ${accent.bg}` }}>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: accent.light }}
                >
                  {Icon && <Icon className="h-5 w-5" style={{ color: accent.text }} />}
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] leading-tight group-hover:text-[#1E3A5F] transition-colors">
                  {category.title}
                </h3>
              </div>
              <span
                className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: accent.light, color: accent.text }}
              >
                {category.serviceCount}
              </span>
            </div>
            <p className="text-sm text-[#64748B] line-clamp-2 mb-4">{category.shortDescription}</p>
            <span
              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
              style={{ color: accent.text }}
            >
              Explore services
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
