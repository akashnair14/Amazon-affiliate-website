import { products, categories } from "@/lib/data";
import ProductGrid from "@/components/products/ProductGrid";
import FilterControls from "@/components/products/FilterControls";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default async function CategoryPage({ params, searchParams }) {
    const { slug } = await params;
    const { page, sort, rating } = await searchParams;

    const category = categories.find(c => c.slug === slug);
    if (!category) {
        notFound();
    }

    let filteredProducts = products.filter(p => p.category === slug);

    // Apply Rating Filter
    if (rating && rating !== "all") {
        const minRating = parseFloat(rating);
        filteredProducts = filteredProducts.filter(p => p.rating >= minRating);
    }

    // Apply Sorting
    if (sort) {
        filteredProducts = [...filteredProducts].sort((a, b) => {
            switch (sort) {
                case "price-low":
                    return a.price - b.price;
                case "price-high":
                    return b.price - a.price;
                case "rating":
                    return b.rating - a.rating;
                case "reviews":
                    return b.reviews - a.reviews;
                default:
                    return 0;
            }
        });
    }

    // Pagination settings
    const itemsPerPage = 6;
    const currentPage = parseInt(page) || 1;
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

    function getPaginationUrl(pageNum) {
        const params = new URLSearchParams();
        if (sort) params.set("sort", sort);
        if (rating) params.set("rating", rating);
        if (pageNum > 1) params.set("page", pageNum);
        const query = params.toString();
        return `/category/${slug}${query ? `?${query}` : ''}`;
    }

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
                            [ Total available items: {filteredProducts.length} ]
                        </p>
                    </div>
                </div>

                {/* Asymmetric Background Decal */}
                <div className="absolute right-[-10vw] top-[-10vh] border-[12px] border-foreground/10 w-[50vw] h-[50vw] rounded-full pointer-events-none mix-blend-overlay"></div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="w-full bg-background relative z-20 -mt-10">
                <FilterControls totalItems={filteredProducts.length} />

                <ProductGrid products={paginatedProducts} />

                {/* Pagination Selection */}
                {totalPages > 1 && (
                    <div className="container mx-auto px-4 lg:px-8 flex items-center justify-center gap-4 py-12 border-t-2 border-foreground border-dashed">
                        <Link
                            href={getPaginationUrl(currentPage - 1)}
                            className={`p-4 border-[3px] border-foreground bg-surface-dim transition-all shadow-neo active:translate-y-1 active:shadow-none ${currentPage === 1 ? 'opacity-30 pointer-events-none' : 'hover:bg-accent hover:text-background'}`}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </Link>

                        <div className="flex items-center gap-2">
                            {[...Array(totalPages)].map((_, i) => (
                                <Link
                                    key={i + 1}
                                    href={getPaginationUrl(i + 1)}
                                    className={`w-12 h-12 border-[3px] border-foreground font-heading text-lg transition-all shadow-neo active:translate-y-1 active:shadow-none flex items-center justify-center
                                        ${currentPage === i + 1 ? 'bg-foreground text-background translate-y-1 shadow-none' : 'bg-card hover:bg-surface-dim'}
                                    `}
                                >
                                    {i + 1}
                                </Link>
                            ))}
                        </div>

                        <Link
                            href={getPaginationUrl(currentPage + 1)}
                            className={`p-4 border-[3px] border-foreground bg-surface-dim transition-all shadow-neo active:translate-y-1 active:shadow-none ${currentPage === totalPages ? 'opacity-30 pointer-events-none' : 'hover:bg-accent hover:text-background'}`}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
