"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Filter, ChevronDown } from "lucide-react";

export default function FilterControls({ totalItems }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentSort = searchParams.get("sort") || "default";
    const currentRating = searchParams.get("rating") || "all";

    const updateParams = (key, value) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value === "default" || value === "all") {
            params.delete(key);
        } else {
            params.set(key, value);
        }
        params.set("page", "1"); // Reset to page 1 on filter change
        router.push(`?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="container mx-auto px-4 lg:px-8 py-6 mb-8 border-[3px] border-foreground bg-card shadow-neo flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
                <div className="bg-foreground text-background p-2">
                    <Filter className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                    Showing <span className="text-foreground font-bold">{totalItems}</span> RESULTS
                </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                {/* Sort Dropdown */}
                <div className="relative group flex-1 md:flex-none">
                    <select
                        value={currentSort}
                        onChange={(e) => updateParams("sort", e.target.value)}
                        className="w-full appearance-none bg-surface-dim border-2 border-foreground px-4 py-3 pr-10 font-heading text-xs uppercase tracking-widest focus:outline-none cursor-pointer hover:bg-white transition-colors"
                    >
                        <option value="default">Sort by: RELEVANCE</option>
                        <option value="price-low">Price: LOW TO HIGH</option>
                        <option value="price-high">Price: HIGH TO LOW</option>
                        <option value="rating">HIGHEST RATING</option>
                        <option value="reviews">MOST REVIEWS</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                </div>

                {/* Rating Filter */}
                <div className="relative group flex-1 md:flex-none">
                    <select
                        value={currentRating}
                        onChange={(e) => updateParams("rating", e.target.value)}
                        className="w-full appearance-none bg-surface-dim border-2 border-foreground px-4 py-3 pr-10 font-heading text-xs uppercase tracking-widest focus:outline-none cursor-pointer hover:bg-white transition-colors"
                    >
                        <option value="all">ANY RATING</option>
                        <option value="4">4.0 STARS & UP</option>
                        <option value="4.5">4.5 STARS & UP</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                </div>

                <button
                    onClick={() => router.push(window.location.pathname)}
                    className="px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-foreground/40 hover:text-accent transition-colors"
                >
                    CLEAR ALL
                </button>
            </div>
        </div>
    );
}
