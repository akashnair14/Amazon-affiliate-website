import ProductCard from "./ProductCard";

export default function ProductGrid({ products, title, subtitle }) {
    if (!products || products.length === 0) {
        return <div className="text-center py-20 font-heading text-xl uppercase tracking-widest text-foreground/50 border-y-[3px] border-foreground border-dashed">No items found in index.</div>;
    }

    return (
        <section className="py-24 px-4 lg:px-8 container mx-auto">
            {title && (
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 w-full animate-entrance">
                    <div className="border-l-[12px] border-accent pl-6">
                        <h2 className="font-heading text-4xl sm:text-6xl lg:text-[7rem] leading-[0.85] tracking-tighter text-foreground uppercase mix-blend-difference break-words hyphens-auto">{title}</h2>
                    </div>
                    {subtitle && <p className="font-heading text-xs tracking-[0.2em] text-foreground/70 uppercase mb-2 border-b-2 border-accent pb-2 md:w-1/3 text-right">{subtitle}</p>}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 auto-rows-min">
                {products.map((product) => (
                    <div key={product.id} className="flex h-full w-full">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </section>
    );
}
