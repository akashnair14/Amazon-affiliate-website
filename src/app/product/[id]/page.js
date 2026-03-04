import { products } from "@/lib/data";
import { notFound } from "next/navigation";
import InteractiveProductLayout from "@/components/products/InteractiveProductLayout";

export async function generateMetadata({ params }) {
    const { id } = await params;
    const product = products.find(p => p.id === id);

    if (!product) return { title: "Product Not Found" };

    return {
        title: product.title,
        description: product.description.substring(0, 160),
        openGraph: {
            title: product.title,
            description: product.description.substring(0, 160),
            images: [product.image],
        }
    };
}

export default async function ProductPage({ params }) {
    const { id } = await params;
    const product = products.find(p => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen pb-20 bg-background w-full animate-fade">
            {/* Schema.org JSON-LD for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org/",
                        "@type": "Product",
                        "name": product.title,
                        "image": product.image,
                        "description": product.description,
                        "category": product.category,
                        "offers": {
                            "@type": "Offer",
                            "availability": "https://schema.org/InStock",
                            "url": product.affiliateLink
                        },
                        "aggregateRating": {
                            "@type": "AggregateRating",
                            "ratingValue": product.rating,
                            "reviewCount": product.reviews
                        }
                    })
                }}
            />

            {/* Header Block */}
            <div className="w-full border-b-[6px] border-foreground py-10 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col">
                    <span className="font-heading text-xs uppercase tracking-widest text-accent mb-3 border-l-[3px] border-accent pl-3 block">
                        Index Registry // {product.category.toUpperCase()}
                    </span>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-[4.5rem] font-black text-foreground uppercase tracking-tighter mix-blend-difference leading-[0.9] max-w-5xl break-words hyphens-auto">
                        {product.title}
                    </h1>
                </div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 mt-10 max-w-7xl animate-entrance">
                <InteractiveProductLayout product={product} allProducts={products} />
            </div>
        </div>
    );
}
