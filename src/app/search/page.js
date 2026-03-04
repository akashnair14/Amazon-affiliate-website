import { products } from "@/lib/data";
import ProductGrid from "@/components/products/ProductGrid";
import Link from "next/link";

export const metadata = {
    title: "Search Results",
};

export default async function SearchPage({ searchParams }) {
    const { q } = await searchParams;
    const query = q || "";
    const lowerQuery = query.toLowerCase();

    // Very basic frontend filter algorithm since we don't have PA-API yet
    const searchResults = products.filter(p =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery) ||
        (p.features && p.features.some(f => f.toLowerCase().includes(lowerQuery)))
    );

    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background min-h-screen">
            <div className="w-full border-b-[8px] border-foreground py-20 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col items-start border-b-4 border-foreground pb-8">
                    <div className="flex flex-col animate-entrance">
                        <span className="font-heading text-xl uppercase tracking-widest text-accent mb-4 block">
                            Search Index
                        </span>
                        <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-black text-foreground uppercase tracking-tighter mix-blend-difference break-all">
                            RESULTS FOR: &quot;{query}&quot;
                        </h1>
                        <p className="mt-4 font-mono text-sm uppercase text-foreground/70">
                            [ {searchResults.length} ITEMS FOUND ]
                        </p>
                    </div>
                </div>
                {/* Asymmetric Background Decal */}
                <div className="absolute right-[-10vw] top-[-10vh] border-[12px] border-foreground/10 w-[50vw] h-[50vw] rounded-full pointer-events-none mix-blend-overlay"></div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="w-full bg-background relative z-20">
                {searchResults.length > 0 ? (
                    <ProductGrid products={searchResults} />
                ) : (
                    <div className="container mx-auto px-4 py-24 text-center flex flex-col items-center justify-center animate-entrance delay-200">
                        <h2 className="font-heading text-3xl md:text-5xl uppercase tracking-widest text-foreground/20 mb-12 border-y-4 border-foreground border-dashed py-12 px-4 w-full mix-blend-difference">
                            No matching items found in the registry.
                        </h2>
                        <Link href="/" className="font-heading tracking-[0.2em] text-sm bg-foreground text-background hover:bg-accent hover:text-foreground transition-crisp px-10 py-5 border-4 border-transparent hover:border-foreground uppercase shadow-neo">
                            Return to Index
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
