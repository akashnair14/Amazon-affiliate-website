import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default function ProductCard({ product }) {
    return (
        <div className="group flex flex-col w-full h-full bg-card border-[3px] border-border hover:border-foreground transition-crisp relative shadow-neo">
            {/* Price Tag Flag */}
            <div className="absolute -top-4 -right-4 bg-accent p-3 border-[3px] border-foreground z-10 rotate-3 group-hover:rotate-[12deg] transition-crisp">
                <span className="font-heading text-sm font-black text-background tracking-widest px-1">
                    SHOP
                </span>
            </div>

            {/* Badges */}
            {product.badges && product.badges.length > 0 && (
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                    {product.badges.map((badge, index) => (
                        <span
                            key={index}
                            className={`font-heading text-[10px] px-3 py-1 uppercase tracking-[0.2em] border-2 border-foreground dark:border-black
              ${badge === "Editor's Pick" ? "bg-accent text-background dark:text-black" : "bg-foreground text-background dark:bg-black dark:text-[#F4F4F0]"}`}
                        >
                            {badge}
                        </span>
                    ))}
                </div>
            )}

            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full bg-surface-dim dark:bg-[#F4F4F0] p-4 flex items-center justify-center border-b-[3px] border-border group-hover:border-foreground transition-crisp">
                <div className="relative w-full h-full mix-blend-multiply transition-all duration-700 pointer-events-none lg:grayscale group-hover:grayscale-0 group-hover:scale-110">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain"
                    />
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-4 bg-card">
                <div className="flex items-center justify-between mb-3 pb-3 border-b-2 border-border border-dashed">
                    <span className="font-heading text-xs tracking-widest text-foreground/50 uppercase">
                        {product.category || "INDEX"}
                    </span>
                    <div className="flex items-center gap-2">
                        <span className="font-heading text-xs uppercase bg-foreground text-background px-2 py-0.5">
                            RATING {product.rating}
                        </span>
                    </div>
                </div>

                <Link href={`/product/${product.id}`} className="mb-2">
                    <h3 className="font-heading text-lg md:text-xl leading-[1.1] text-foreground lowercase hover:text-accent transition-colors line-clamp-2">
                        {product.title}
                    </h3>
                </Link>

                {/* Action Block */}
                <div className="mt-auto pt-2">
                    <a
                        href={product.affiliateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex items-center justify-between w-full bg-surface-dim hover:bg-accent border-2 border-foreground p-3 transition-crisp"
                    >
                        <span className="font-heading tracking-widest text-sm text-foreground group-hover/btn:text-background transition-colors">
                            BUY ON AMAZON
                        </span>
                        <ExternalLink className="w-5 h-5 text-foreground group-hover/btn:text-background group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </div>
    );
}
