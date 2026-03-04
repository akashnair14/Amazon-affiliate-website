import { products, categories } from "@/lib/data";
import ProductGrid from "@/components/products/ProductGrid";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }) {
    const { slug } = await params;

    const category = categories.find(c => c.slug === slug);
    if (!category) {
        notFound();
    }

    const categoryProducts = products.filter(p => p.category === slug);

    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background">
            <div className="w-full border-b-[8px] border-foreground py-20 lg:py-32 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col lg:flex-row items-end justify-between border-b-4 border-foreground pb-8">
                    <div className="flex flex-col animate-entrance">
                        <span className="font-heading text-xl uppercase tracking-widest text-accent mb-4 block">
                            Index Selection
                        </span>
                        <h1 className="font-heading text-6xl md:text-[6rem] leading-[0.8] font-black text-foreground uppercase tracking-tighter mix-blend-difference">
                            {category.name}
                        </h1>
                    </div>
                    <div className="mt-8 lg:mt-0 lg:max-w-md animate-entrance delay-200 lg:text-right border-l-4 lg:border-l-0 lg:border-r-4 border-foreground pl-6 lg:pl-0 lg:pr-6 border-dashed">
                        <p className="font-heading text-sm uppercase tracking-[0.2em] text-foreground/70">
                            {category.description || "Curated catalogue of extreme utility gear."}
                        </p>
                        <p className="mt-4 font-mono text-xs uppercase text-foreground/50">
                            [ Total available items: {categoryProducts.length} ]
                        </p>
                    </div>
                </div>

                {/* Asymmetric Background Decal */}
                <div className="absolute right-[-10vw] top-[-10vh] border-[12px] border-foreground/10 w-[50vw] h-[50vw] rounded-full pointer-events-none mix-blend-overlay"></div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="w-full bg-background relative z-20">
                <ProductGrid products={categoryProducts} />
            </div>
        </div>
    );
}
