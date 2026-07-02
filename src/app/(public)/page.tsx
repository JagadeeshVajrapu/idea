"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { CategoryCard } from "@/components/cards/category-card";
import { WaveDivider } from "@/components/ui/wave-divider";
import { AnimatedHeroGallery } from "@/components/sections/animated-hero-gallery";
import { ProcessSteps } from "@/components/sections/process-steps";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { SectionHeader } from "@/components/sections/section-header";
import { heroStats, serviceCategories } from "@/lib/data/services";
import { howItWorks, platformFeatures } from "@/lib/data/content";
import { testimonials, partners, certifications } from "@/lib/data";
import { sectionImages } from "@/lib/media/images";
import { getCategoryAccent } from "@/lib/category-colors";
import { BRAND } from "@/lib/brand";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[min(100svh,900px)] flex items-center overflow-hidden">
        <div className="absolute inset-0 gradient-hero-premium" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(197,165,114,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(13,148,136,0.1),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 text-[#D4AF37] text-sm font-semibold uppercase tracking-widest mb-5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                {BRAND.tagline}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="text-4xl sm:text-5xl xl:text-[3.25rem] font-black text-white leading-[1.1] tracking-tight mb-6"
              >
                Enterprise workforce services,{" "}
                <span className="gradient-text-premium">delivered with precision</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed"
              >
                Book verified professionals for <strong className="text-white">daily shifts</strong> or <strong className="text-white">monthly contracts</strong> — security, housekeeping, manpower, and facility teams across India with full compliance and 24×7 support.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24 }}
                className="flex flex-wrap gap-3 mb-10"
              >
                <Button asChild size="lg" className="gradient-gold text-[#0F172A] border-0 h-13 px-7 font-bold rounded-xl hover:opacity-95">
                  <Link href="/book">Book a Service <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-13 px-7 font-semibold rounded-xl border-white/30 text-white bg-white/5 hover:bg-white/15">
                  <Link href="/services">Explore Categories</Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-6 border-t border-white/10"
              >
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl sm:text-3xl font-black text-white">
                      {s.label === "Customer Support" ? "24×7" : <AnimatedCounter value={s.value} suffix={s.suffix} />}
                    </p>
                    <p className="text-xs text-white/55 mt-1">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <AnimatedHeroGallery />
          </div>
        </div>

        <WaveDivider className="absolute bottom-0 left-0 right-0 text-[#F8FAFC]" />
      </section>

      {/* Trust bar */}
      <section className="py-6 bg-white border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
          {certifications.map((c) => (
            <span key={c} className="text-xs font-semibold text-[#64748B] flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />{c}
            </span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Simple process"
            title="How Rakshak Connect works"
            subtitle="From service selection to on-ground deployment — a streamlined enterprise booking experience built for facility managers and HR teams."
          />
          <ProcessSteps steps={howItWorks} />
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 sm:py-24 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Service categories"
            title="Complete workforce solutions"
            subtitle="Six specialized verticals covering every operational need — from gate security to integrated facility management."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {serviceCategories.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="gradient-cta text-white h-12 px-8 rounded-xl font-semibold border-0">
              <Link href="/services">View all services <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Platform features */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-14">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-xl border border-[#E2E8F0]">
              <Image src={sectionImages.platform} alt="Enterprise platform dashboard" fill className="object-cover" />
            </div>
            <div>
              <SectionHeader
                badge="Why enterprises choose us"
                title="Built for compliance, scale, and speed"
                subtitle="Whether you manage a single office or a nationwide portfolio, Rakshak Connect delivers verified teams with the governance your operations demand."
                align="left"
              />
            </div>
          </div>
          <FeatureGrid features={platformFeatures} />
        </div>
      </section>

      {/* Popular services strip */}
      <section className="py-16 bg-[#F8FAFC] border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-xs font-bold text-[#1E3A5F] uppercase tracking-widest mb-8">Quick access</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {serviceCategories.map((cat, i) => {
              const accent = getCategoryAccent(cat.id);
              return (
                <motion.div key={cat.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
                  <Link href={`/services/${cat.slug}`} className="block group">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-2 border transition-colors" style={{ borderColor: accent.border }}>
                      <Image src={cat.cardImage} alt={cat.title} fill className="object-cover group-hover:scale-105 transition-transform duration-400" sizes="200px" />
                    </div>
                    <p className="text-sm font-semibold text-[#0F172A] text-center group-hover:text-[#1E3A5F] transition-colors">{cat.title}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials + partners */}
      <section className="py-20 sm:py-24 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader badge="Client success" title="Trusted by leading organizations" subtitle="Facility managers, HR directors, and operations heads across India rely on Rakshak Connect for mission-critical workforce services." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-[#E2E8F0] card-hover">
                <p className="text-[#64748B] text-sm leading-relaxed mb-4">&ldquo;{t.content}&rdquo;</p>
                <p className="font-semibold text-[#0F172A] text-sm">{t.name}</p>
                <p className="text-xs text-[#94A3B8]">{t.role}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.map((p) => (
              <span key={p} className="px-4 py-2 rounded-lg bg-white border border-[#E2E8F0] text-sm font-semibold text-[#64748B]">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="rounded-3xl gradient-hero-premium px-8 py-14 sm:px-16 text-center glow-premium border border-white/10">
            <p className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest mb-3">Start today</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Deploy verified teams in 24–48 hours</h2>
            <p className="text-white/75 mb-8 max-w-lg mx-auto">Book online, speak with our enterprise team, or log in to manage existing contracts — all from one platform.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="gradient-gold text-[#0F172A] border-0 h-13 px-10 font-bold rounded-xl">
                <Link href="/book">Request a service</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 px-8 rounded-xl border-white/30 text-white bg-white/5 hover:bg-white/15 font-semibold">
                <Link href="/contact">Talk to sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
