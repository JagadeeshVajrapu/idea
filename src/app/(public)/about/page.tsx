"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Timeline } from "@/components/ui/timeline";
import { PageHero } from "@/components/sections/page-hero";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { SectionHeader } from "@/components/sections/section-header";
import { heroStats } from "@/lib/data/services";
import { aboutValues } from "@/lib/data/content";
import { timeline, certifications, companyStats } from "@/lib/data";
import { pageHeroImages, sectionImages } from "@/lib/media/images";
import { BRAND } from "@/lib/brand";

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.about}
        badge="Our story"
        title={`About ${BRAND.name}`}
        subtitle="For over 17 years, we have connected India's leading organizations with verified security, housekeeping, manpower, and facility management professionals — now powered by a unified digital platform."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative h-72 sm:h-[420px] rounded-2xl overflow-hidden shadow-xl border border-[#E2E8F0]">
            <Image src={sectionImages.team} alt="Rakshak Connect operations team" fill className="object-cover" />
          </div>
          <div>
            <SectionHeader
              badge="Who we are"
              title="India's trusted workforce partner"
              subtitle="From a 50-person security firm in Mumbai to a pan-India enterprise serving 500+ clients — Rakshak Connect combines on-ground expertise with technology-driven service delivery."
              align="left"
            />
            <p className="text-[#64748B] leading-relaxed mb-6 -mt-6">
              We employ 5,000+ professionals across security, housekeeping, technical maintenance, and corporate staffing. Every deployment is backed by statutory compliance, supervisor audits, and a dedicated account management team.
            </p>
            <Button asChild className="gradient-cta text-white border-0 font-bold rounded-xl h-11">
              <Link href="/book">Book a service <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader badge="Our values" title="What drives every deployment" subtitle="These principles guide how we hire, train, deploy, and support the professionals who represent your brand on-site." />
          <FeatureGrid features={aboutValues} />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader badge="Milestones" title="Our journey since 2008" />
          <Timeline items={timeline} />
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {companyStats.map((s) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center bg-white rounded-2xl p-6 border border-[#E2E8F0]">
                <p className="text-3xl font-black text-[#1E3A5F]"><AnimatedCounter value={s.value} suffix={s.suffix} /></p>
                <p className="text-sm text-[#64748B] mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
          <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-[#E2E8F0]">
            <Image src={sectionImages.operations} alt="Operations center" fill className="object-cover" />
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {certifications.map((c) => (
              <span key={c} className="px-4 py-2 rounded-lg bg-white border border-[#E2E8F0] text-sm font-semibold text-[#1E3A5F]">{c}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
