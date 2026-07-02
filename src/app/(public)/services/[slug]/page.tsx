import { notFound } from "next/navigation";
import { getAllCategorySlugs, getCategoryBySlug } from "@/lib/data/services";
import { CategoryDetailClient } from "./category-detail-client";

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  return <CategoryDetailClient category={category} />;
}
