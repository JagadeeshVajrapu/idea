"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryCard } from "@/components/cards/category-card";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-steps";
import { SectionHeader } from "@/components/sections/section-header";
import { serviceCategories } from "@/lib/data/services";
import { howItWorks } from "@/lib/data/content";
import { pageHeroImages } from "@/lib/media/images";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.services}
        badge="Full catalog"
        title="Enterprise service categories"
        subtitle="36+ bookable services across security, housekeeping, manpower, technical maintenance, facility management, and corporate staffing — all with transparent starting prices."
      >
        <Button asChild className="mt-6 gradient-gold text-[#0F172A] border-0 font-bold rounded-xl h-11">
          <Link href="/book">Start booking <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </PageHero>

      <section className="py-16 gradient-mesh">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {serviceCategories.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader badge="Booking flow" title="From request to deployment" subtitle="Every service follows the same transparent process — select, specify, confirm, and track from your dashboard." />
          <ProcessSteps steps={howItWorks} />
        </div>
      </section>
    </>
  );
}
