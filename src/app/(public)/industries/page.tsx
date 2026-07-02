"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeader } from "@/components/sections/section-header";
import { industryHighlights } from "@/lib/data/content";
import { industries } from "@/lib/data";
import { pageHeroImages } from "@/lib/media/images";

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.industries}
        badge="Sector expertise"
        title="Industries we serve"
        subtitle="Tailored workforce solutions for healthcare, manufacturing, corporate campuses, hospitality, retail, and government — with sector-specific compliance and training protocols."
      />

      <section className="py-16 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-3 gap-8">
          {industryHighlights.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <h3 className="font-bold text-[#0F172A] mb-2">{item.title}</h3>
              <p className="text-sm text-[#64748B] mb-4 leading-relaxed">{item.description}</p>
              <ul className="space-y-1">
                {item.services.map((s) => (
                  <li key={s} className="text-xs font-medium text-[#1E3A5F] flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[#C5A572]" />{s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader badge="All sectors" title="10 industries, one trusted partner" subtitle="Each sector receives customized SOPs, uniform standards, and supervisors trained for your environment's unique requirements." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <motion.article
                key={ind.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={ind.image} alt={ind.title} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 border-t-2 border-[#1E3A5F]">
                  <h3 className="text-base font-bold text-[#0F172A] mb-1">{ind.title}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">{ind.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild className="gradient-cta text-white border-0 h-12 px-8 font-bold rounded-xl">
              <Link href="/contact">Discuss your industry needs <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
