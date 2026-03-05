import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductGrid from "@/components/products/ProductGrid";
import { categories, products } from "@/lib/data";
import Link from "next/link";

export default function Home() {
  // Helper to get trending products
  const trendingDisplay = products.filter(p => p.badges.includes("Best Seller") || p.badges.includes("Editor's Pick")).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Visual indices directory */}
      <Categories categories={categories} />

      {/* Trending Section */}
      <div className="bg-background border-b-[12px] border-foreground">
        <ProductGrid
          title="TRENDING NOW"
          subtitle="MOST POPULAR INDEX ACROSS ALL DEPARTMENTS"
          products={trendingDisplay}
        />
        <div className="container mx-auto px-4 lg:px-8 pb-16 flex justify-end gap-6">
          <Link
            href="/search"
            className="font-heading text-xl uppercase tracking-widest border-[3px] border-foreground bg-surface-dim hover:bg-foreground hover:text-background transition-crisp px-10 py-5 shadow-neo active:translate-y-1 active:shadow-none flex items-center gap-4 group"
          >
            DISCOVER ALL PRODUCTS
            <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
