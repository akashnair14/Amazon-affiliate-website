"use client";

import { useState } from "react";
import { Star, Check, ExternalLink, ShieldCheck, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import AIChatbot from "./AIChatbot";

export default function InteractiveProductLayout({ product, allProducts }) {
    // Check if product has selectable options
    const hasColors = product.colors && product.colors.length > 0;
    const hasConfigs = product.configurations && product.configurations.length > 0;

    // State for variants
    const [selectedColor, setSelectedColor] = useState(hasColors ? product.colors[0] : null);
    const [selectedConfig, setSelectedConfig] = useState(hasConfigs ? product.configurations[0] : null);

    // Derive active variant
    // We prioritize finding a match in product.variants based on BOTH selections
    // If not found, we fallback to specific color links or config links, then the base product link.
    const activeVariant = product.variants?.find(v => {
        const matchColor = selectedColor ? v.color === selectedColor.name : true;
        const matchConfig = selectedConfig ? v.config === selectedConfig.name : true;
        return matchColor && matchConfig;
    });

    // Derive dynamic UI properties based on current selections
    const activeImage = activeVariant?.image || selectedColor?.image || product.image;
    const activeLink = activeVariant?.affiliateLink || selectedConfig?.affiliateLink || selectedColor?.affiliateLink || product.affiliateLink;
    const isBaseModel = (!selectedColor && !selectedConfig) || (hasConfigs && selectedConfig.name === product.configurations[0].name);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Image Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-card dark:bg-[#F4F4F0] border-[3px] border-foreground p-8 flex items-center justify-center relative shadow-neo group">
                <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                    {product.badges && product.badges.map((badge, index) => (
                        <span
                            key={index}
                            className={`font-heading text-[10px] uppercase tracking-widest px-2 py-1 border-2 border-foreground dark:border-black shadow-[2px_2px_0px_0px_currentColor] dark:shadow-[2px_2px_0px_0px_black]
                            ${badge === "Editor's Pick" ? "bg-accent text-background dark:text-black" : "bg-foreground text-background dark:bg-black dark:text-[#F4F4F0]"}`}
                        >
                            {badge}
                        </span>
                    ))}
                </div>

                <div className="relative w-full aspect-square max-w-sm mix-blend-multiply transition-all duration-700 ease-in-out pointer-events-none lg:grayscale group-hover:grayscale-0">
                    <Image
                        src={activeImage}
                        alt={product.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain transition-opacity duration-300"
                    />
                </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 flex flex-col">
                <div className="flex flex-wrap items-center gap-4 mb-6 pb-4 border-b-[3px] border-border/50 border-dashed">
                    <div className="flex items-center text-accent">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-6 h-6 ${(i < Math.floor(product.rating)) ? 'fill-current' : (i < product.rating && product.rating % 1 !== 0) ? 'fill-current opacity-50' : 'text-border'}`}
                            />
                        ))}
                    </div>
                    <span className="font-heading text-3xl tracking-tighter text-foreground">{product.rating}</span>
                    <span className="font-mono text-xs uppercase tracking-widest text-foreground/50 border-l-2 border-foreground pl-4">({product.reviews.toLocaleString()} Logs)</span>
                </div>

                {/* Configuration Matrices (Only shown if options exist) */}
                {(hasColors || hasConfigs) && (
                    <div className="flex flex-col gap-4 mb-4 border-[3px] border-foreground p-4 bg-card shadow-neo">
                        {/* Color Selector */}
                        {hasColors && (
                            <div className="flex flex-col gap-3">
                                <span className="font-heading text-xs uppercase tracking-widest text-foreground/50">1. Finish Selection</span>
                                <div className="flex flex-wrap gap-4">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color)}
                                            className={`group relative flex items-center justify-center p-1 border-[3px] transition-all
                                                ${selectedColor?.name === color.name ? 'border-foreground shadow-[2px_2px_0px_0px_currentColor]' : 'border-transparent hover:border-border'}
                                            `}
                                        >
                                            <div
                                                className="w-10 h-10 border-2 border-foreground/20"
                                                style={{ backgroundColor: color.hex }}
                                            />
                                            {/* Tooltip */}
                                            <div className="absolute top-full mt-2 hidden group-hover:block bg-foreground text-background font-mono text-[10px] px-2 py-1 uppercase tracking-widest z-20 whitespace-nowrap">
                                                {color.name}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <span className="font-mono text-xs uppercase text-foreground/80 font-bold border-l-2 border-foreground pl-2 mt-1">
                                    Active: {selectedColor?.name}
                                </span>
                            </div>
                        )}

                        {/* Storage/Config Selector */}
                        {hasConfigs && (
                            <div className="flex flex-col gap-3">
                                <span className="font-heading text-xs uppercase tracking-widest text-foreground/50">{hasColors ? '2.' : '1.'} Specs / Capacity</span>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {product.configurations.map((config) => (
                                        <button
                                            key={config.name}
                                            onClick={() => setSelectedConfig(config)}
                                            className={`font-heading text-xs md:text-sm uppercase tracking-tighter p-2 border-[3px] transition-all text-left
                                                ${selectedConfig?.name === config.name ? 'border-foreground bg-foreground text-background shadow-[4px_4px_0px_0px_currentColor]' : 'border-border/50 text-foreground/70 hover:border-foreground hover:text-foreground hover:bg-surface-dim'}
                                            `}
                                        >
                                            {config.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Price & Action Block - Refined & Sleek */}
                <div className="mb-6 flex flex-col gap-3">
                    <div className="flex items-stretch border-[3px] border-foreground shadow-neo overflow-hidden h-20 md:h-[72px]">
                        <div className="flex-[3] bg-card px-4 md:px-6 flex items-center gap-4">
                            <div className="w-2 h-2 bg-accent animate-pulse rounded-full flex-shrink-0" />
                            <div className="flex flex-col">
                                <span className="font-mono text-[9px] md:text-[10px] uppercase text-foreground/50 tracking-widest leading-none mb-1.5">Current Status</span>
                                <span className="font-heading text-xl md:text-2xl font-black text-foreground tracking-tighter leading-none">CHECK PRICE</span>
                            </div>
                        </div>
                        <a
                            href={activeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-[2] bg-accent hover:bg-foreground text-background font-heading text-lg md:text-xl tracking-tighter uppercase flex items-center justify-center gap-3 px-6 transition-crisp group border-l-[3px] border-foreground text-center"
                        >
                            BUY NOW <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-1">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground/60">
                            <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Secure via Amazon
                        </div>
                        <div className="hidden sm:block w-px h-3 bg-foreground/20" />
                        <div className="font-mono text-[10px] uppercase text-foreground/40 italic">
                            {isBaseModel ? 'Prices verified; check current site value.' : 'Variant pricing applies; check current site value.'}
                        </div>
                    </div>
                </div>

                <div className="mb-2 font-mono text-xs md:text-sm leading-relaxed text-foreground/80 uppercase">
                    <p className="border-l-4 border-accent pl-4 py-1">
                        {product.description}
                    </p>
                </div>

                {/* Features & Pros/Cons Tabs */}
                <div className="flex flex-col gap-8 w-full mt-2">
                    <div>
                        <h3 className="font-heading text-2xl uppercase tracking-tighter text-foreground mb-4 border-b-[3px] border-foreground pb-3">Technical Specifications</h3>

                        {product.specs && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 bg-surface-dim border-[3px] border-foreground p-4 shadow-neo">
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <div key={key} className="flex flex-col">
                                        <span className="font-mono text-[10px] uppercase text-foreground/50 tracking-widest mb-1">{key}</span>
                                        <span className="font-heading text-sm md:text-base uppercase text-foreground leading-tight">{value}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <ul className="flex flex-col gap-0 border-l-[3px] border-foreground">
                            {product.features && product.features.map((feature, i) => (
                                <li key={i} className="flex gap-4 items-center bg-transparent border-b border-border/50 py-3 pl-4 hover:bg-surface-dim transition-colors">
                                    <div className="p-1 bg-foreground text-background">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    <span className="font-heading text-base tracking-tight uppercase text-foreground">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full border-t-[6px] border-foreground pt-8">
                        <div className="bg-card border-[3px] border-foreground shadow-neo p-6 flex flex-col h-full">
                            <h3 className="font-heading text-xl uppercase tracking-tighter text-foreground mb-5 flex items-center gap-3">
                                <div className="w-3 h-3 bg-accent" />
                                Positive Markers
                            </h3>
                            <ul className="space-y-3">
                                {product.pros && product.pros.map((pro, i) => (
                                    <li key={i} className="flex items-start gap-3 text-foreground/80 font-mono text-xs uppercase">
                                        <Check className="w-4 h-4 text-accent flex-shrink-0" /> {pro}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-surface-dim border-[3px] border-foreground shadow-neo p-6 flex flex-col h-full">
                            <h3 className="font-heading text-xl uppercase tracking-tighter text-foreground mb-5 flex items-center gap-3">
                                <div className="w-3 h-3 bg-foreground" />
                                Negative Markers
                            </h3>
                            <ul className="space-y-3">
                                {product.cons && product.cons.map((con, i) => (
                                    <li key={i} className="flex items-start gap-3 text-foreground/70 font-mono text-xs uppercase">
                                        <X className="w-4 h-4 text-foreground flex-shrink-0" /> {con}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <AIChatbot product={product} />
        </div>
    );
}
