"use client";

import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { CategoryCard } from "@/components/cards/category-card";
import { serviceCategories } from "@/lib/data/services";

export default function AdminServicesPage() {
  return (
    <>
      <DashboardNavbar title="Services" subtitle="Manage service categories" />
      <div className="p-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceCategories.map((cat, i) => (
          <CategoryCard key={cat.id} category={cat} index={i} />
        ))}
      </div>
    </>
  );
}
