import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductGrid from "@/components/products/ProductGrid";
import { categories, products } from "@/lib/data";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Visual indices directory */}
      <Categories categories={categories} />

      {/* Category-wise structured layouts */}
      <div className="flex flex-col">
        {categories.map((category, index) => {
          // Get top 3 products for this category to show as a preview
          const categoryProducts = products.filter(p => p.category === category.slug).slice(0, 3);

          if (categoryProducts.length === 0) return null;

          return (
            <div
              key={category.slug}
              className={`border-b-[12px] border-foreground ${index % 2 === 0 ? 'bg-background' : 'bg-surface-dim'}`}
            >
              <ProductGrid
                title={category.name}
                subtitle={`TOP RATED // ${category.description.toUpperCase()}`}
                products={categoryProducts}
              />
              <div className="container mx-auto px-4 lg:px-8 pb-16 flex justify-end">
                <Link
                  href={`/category/${category.slug}`}
                  className="font-heading text-xl uppercase tracking-widest bg-foreground text-background hover:bg-accent hover:text-foreground transition-crisp px-10 py-5 shadow-neo border-[3px] border-transparent hover:border-foreground flex items-center gap-4 group"
                >
                  VIEW FULL {category.name} DEPARTMENT
                  <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
