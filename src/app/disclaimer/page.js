export const metadata = {
    title: "Disclaimer",
    description: "Read the Affiliate Disclaimer and Legal Notice for PrimePicks.",
};

export default function DisclaimerPage() {
    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background min-h-screen">
            <div className="w-full border-b-[8px] border-foreground py-20 lg:py-32 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col animate-entrance border-b-4 border-foreground pb-8">
                    <span className="font-heading text-xl md:text-2xl uppercase tracking-widest text-accent mb-4 block">
                        Legal Documentation
                    </span>
                    <h1 className="font-heading text-5xl md:text-[6rem] leading-[0.8] font-black text-foreground uppercase tracking-tighter mix-blend-difference mb-4">
                        DISCLAIMER.
                    </h1>
                    <p className="font-mono text-sm uppercase tracking-widest text-foreground/60 mt-4 border-l-4 border-foreground pl-4">
                        [ Last Updated: \`2026-03-01\` ]
                    </p>
                </div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16 w-full max-w-4xl relative z-20">
                <div className="flex flex-col border-4 border-foreground p-8 md:p-12 shadow-neo animate-entrance delay-200 bg-card">
                    <p className="font-heading text-xl md:text-2xl leading-relaxed text-foreground uppercase mb-12 border-b-4 border-foreground border-dashed pb-8">
                        <span className="text-accent font-black">PrimePicks</span> is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to generate operational vectors by advertising and linking to Amazon.com.
                    </p>

                    <div className="space-y-12">
                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4">
                                <span className="text-accent">01.</span> Financial Architecture
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase mb-4 pl-12 border-l-4 border-accent">
                                Clicking on links to products on our index and executing a purchase command results in a commission credited to this operation. <strong>CRUCIALLY: BUYING VIA AN AFFILIATE LINK COSTS YOU ABSOLUTELY NOTHING EXTRA.</strong> The execution price on Amazon remains exactly the same. Amazon simply allocates a micro-percentage of their profit as a referral bounty.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">02.</span> Operational Integrity
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12">
                                We pride ourselves on editorial isolation. While we receive commissions, it does NOT influence our indexing protocols. We strictly reject sponsored placements, and entities cannot inject capital to be featured as a &quot;PrimePick&quot;. Our registries are compiled through independent data mining, verified cross-referencing, and actual product utility matrices.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">03.</span> Trademark Notice
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12">
                                Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates. All pricing and availability data displayed on this network is subject to real-time fluctuation.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
