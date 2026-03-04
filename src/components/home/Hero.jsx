import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative w-full border-b-[8px] border-foreground">
            <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32 flex flex-col items-start gap-12 relative z-10">

                {/* Asymmetrical High-Impact Editorial Layout */}
                <div className="flex flex-col max-w-[90vw]">
                    <div className="overflow-hidden">
                        <h1 className="animate-entrance delay-100 font-heading text-6xl md:text-8xl lg:text-[10rem] leading-[0.8] text-foreground tracking-tighter mix-blend-difference mb-2">
                            THE ABSOLUTE
                        </h1>
                    </div>
                    <div className="overflow-hidden flex items-center gap-6 md:gap-12">
                        <div className="hidden md:block animate-line delay-400 h-4 w-32 bg-accent" />
                        <h1 className="animate-entrance delay-200 font-heading text-6xl md:text-8xl lg:text-[10rem] leading-[0.8] text-accent tracking-tighter">
                            BEST.
                        </h1>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 w-full mt-12 md:mt-24">
                    <div className="md:col-span-4 overflow-hidden border-t-4 border-foreground pt-4">
                        <p className="animate-entrance delay-300 text-lg md:text-xl text-foreground font-semibold leading-relaxed">
                            [ 01 ] We analyze thousands of data points to curate the definitive collection of Amazon&apos;s highest quality gear.
                        </p>
                    </div>
                    <div className="md:col-span-4 md:col-start-9 overflow-hidden">
                        <div className="animate-entrance delay-500">
                            <Link
                                href="#indices"
                                className="group flex items-center justify-between w-full bg-foreground text-background hover:bg-accent transition-crisp p-6 border-b-8 border-r-8 border-background shadow-neo"
                            >
                                <span className="font-heading text-2xl tracking-tighter">ALL DEPARTMENTS</span>
                                <ArrowUpRight className="w-8 h-8 group-hover:rotate-45 transition-crisp" />
                            </Link>
                        </div>
                        <div className="animate-entrance delay-600 mt-6 pt-6 border-t border-border">
                            <p className="text-sm font-medium uppercase tracking-widest text-foreground/60">
                                Updated Daily // Live Price Index // Verified
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Contextual Grid/Mesh Pattern overlay (pure CSS geometry) */}
            <div className="absolute top-0 right-0 w-[50vw] h-full pointer-events-none opacity-20 border-l border-border flex flex-col">
                <div className="flex-1 border-b border-border border-dashed" />
                <div className="flex-1" />
            </div>
        </section>
    );
}
