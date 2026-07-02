"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/cards/service-card";
import { SectionHeader } from "@/components/sections/section-header";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { getCategoryAccent } from "@/lib/category-colors";
import type { ServiceCategory } from "@/lib/data/services";

const categoryFeatures = (category: ServiceCategory) =>
  category.whyChoose.map((text, i) => ({
    title: `Advantage ${i + 1}`,
    description: text,
    icon: ["ShieldCheck", "Zap", "Award", "Headphones"][i] ?? "Check",
  }));

export function CategoryDetailClient({ category }: { category: ServiceCategory }) {
  const accent = getCategoryAccent(category.id);

  return (
    <>
      <section className="relative pt-24 pb-0 overflow-hidden">
        <Image src={category.heroImage} alt={category.title} fill className="object-cover" priority />
        <div className="absolute inset-0 gradient-hero-premium opacity-[0.88]" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${accent.bg}44 0%, transparent 60%)` }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/services" className="inline-flex items-center gap-1 text-white/60 hover:text-white text-sm mb-6 transition-colors">
              ← All categories
            </Link>
            <span className="block text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">{category.serviceCount} services available</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">{category.title}</h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed mb-8">{category.description}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {category.benefits.map((b) => (
                <span key={b} className="px-3 py-1.5 rounded-lg text-white text-sm font-medium border border-white/20 bg-white/10">
                  {b}
                </span>
              ))}
            </div>
            <Button asChild className="gradient-gold text-[#0F172A] border-0 h-12 px-7 font-bold rounded-xl">
              <Link href={`/book?category=${category.slug}`}>
                Book {category.title} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-14 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader badge="Why this category" title={`Why choose our ${category.title.toLowerCase()}`} subtitle={category.shortDescription} />
          <FeatureGrid features={categoryFeatures(category)} />
        </div>
      </section>

      <section className="py-16 sm:py-20 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A]">Available services</h2>
              <p className="text-[#64748B] mt-1">{category.serviceCount} services — book instantly with transparent pricing</p>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {category.whyChoose.slice(0, 2).map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#475569]">
                  <Check className="h-4 w-4" style={{ color: accent.bg }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {category.services.map((svc, i) => (
              <ServiceCard key={svc.id} service={svc} categorySlug={category.slug} categoryId={category.id} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
