import Link from "next/link";
import { Monitor, Home, Smartphone, Tv, Shirt, Sparkles, Dumbbell, Baby, Car, Book, Layout, ShoppingCart } from "lucide-react";

const categoryIcons = {
    Smartphone,
    Monitor,
    Tv,
    Shirt,
    Home,
    Sparkles,
    Dumbbell,
    Baby,
    Car,
    Book,
    Layout,
    ShoppingCart
};

export default function Categories({ categories }) {
    if (!categories) return null;

    return (
        <section id="indices" className="py-24 border-y-8 border-foreground relative overflow-hidden bg-background">
            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b-4 border-foreground pb-6">
                    <h2 className="font-heading text-4xl md:text-6xl text-foreground tracking-tighter uppercase mb-4 md:mb-0 mix-blend-difference">
                        DEPARTMENTS
                    </h2>
                    <p className="font-heading tracking-[0.2em] text-sm text-foreground/60 w-full md:w-auto text-left md:text-right max-w-sm">
                        Hand-picked gear and essentials <br />sorted by category.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {categories.map((category, idx) => {
                        const IconComponent = categoryIcons[category.icon];

                        // Compact symmetric layout rhythm
                        let bgClass = "bg-card hover:bg-foreground";
                        let textColor = "text-foreground dark:text-foreground group-hover:text-background dark:group-hover:text-background";
                        let descColor = "text-foreground/60 dark:text-foreground/60 group-hover:text-background/80 dark:group-hover:text-background/80";
                        let iconBoxBg = "bg-foreground text-background group-hover:bg-background group-hover:text-foreground";

                        if (idx % 4 === 1) {
                            bgClass = "bg-foreground hover:bg-accent";
                            textColor = "text-background dark:text-background group-hover:text-background dark:group-hover:text-black";
                            descColor = "text-background/80 dark:text-background/80 group-hover:text-background/80 dark:group-hover:text-black/80";
                            iconBoxBg = "bg-background text-foreground dark:group-hover:bg-black dark:group-hover:text-white";
                        } else if (idx % 4 === 2) {
                            bgClass = "bg-accent hover:bg-foreground";
                            textColor = "text-background dark:text-black group-hover:text-background dark:group-hover:text-background";
                            descColor = "text-background/80 dark:text-black/80 group-hover:text-background/80 dark:group-hover:text-background/80";
                            iconBoxBg = "bg-background text-foreground dark:bg-black dark:text-white dark:group-hover:bg-background dark:group-hover:text-foreground";
                        } else if (idx % 4 === 3) {
                            bgClass = "bg-surface-dim hover:bg-card";
                            textColor = "text-foreground dark:text-foreground group-hover:text-foreground dark:group-hover:text-foreground";
                            descColor = "text-foreground/60 dark:text-foreground/60 group-hover:text-foreground/60 dark:group-hover:text-foreground/60";
                            iconBoxBg = "bg-foreground text-background";
                        }

                        return (
                            <Link
                                href={`/category/${category.slug}`}
                                key={category.slug}
                                className={`group flex flex-col items-start p-6 md:p-8 border-[3px] md:border-4 border-foreground transition-crisp relative overflow-hidden shadow-neo hover:-translate-y-2 hover:shadow-neo-hover ${bgClass}`}
                            >
                                <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.15] group-hover:scale-125 group-hover:rotate-12 transition-all duration-700 pointer-events-none mix-blend-overlay">
                                    {IconComponent && <IconComponent className="w-32 h-32 md:w-40 md:h-40" />}
                                </div>
                                <div className={`mb-auto p-3 transition-crisp border-2 border-foreground/10 ${iconBoxBg}`}>
                                    {IconComponent && <IconComponent className="w-6 h-6" />}
                                </div>
                                <div className="mt-8 md:mt-12 w-full pt-4 md:pt-6 border-t border-foreground/20 border-dashed relative z-10">
                                    <h3 className={`font-heading text-xl md:text-2xl uppercase tracking-tighter ${textColor} transition-colors`}>
                                        {category.name}
                                    </h3>
                                    {category.description && (
                                        <p className={`mt-1 md:mt-2 font-mono text-[10px] md:text-xs uppercase tracking-widest ${descColor} transition-colors`}>
                                            {'//'} {category.description}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>

            {/* Background Texture */}
            <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
        </section>
    );
}
