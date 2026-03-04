export const metadata = {
    title: "Terms of Service",
    description: "Read the Terms of Service for using PrimePicks.",
};

export default function TermsPage() {
    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background min-h-screen">
            <div className="w-full border-b-[8px] border-foreground py-20 lg:py-32 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col animate-entrance border-b-4 border-foreground pb-8">
                    <span className="font-heading text-xl md:text-2xl uppercase tracking-widest text-accent mb-4 block">
                        Legal Documentation
                    </span>
                    <h1 className="font-heading text-5xl md:text-[6rem] leading-[0.8] font-black text-foreground uppercase tracking-tighter mix-blend-difference mb-4">
                        TOS.
                    </h1>
                    <p className="font-mono text-sm uppercase tracking-widest text-foreground/60 mt-4 border-l-4 border-foreground pl-4">
                        [ Last Updated: \`2026-03-01\` ]
                    </p>
                </div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16 w-full max-w-4xl relative z-20">
                <div className="flex flex-col border-4 border-foreground p-8 md:p-12 shadow-neo animate-entrance delay-200 bg-card">
                    <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase mb-12 border-b-4 border-foreground border-dashed pb-8">
                        By accessing and navigating <span className="text-accent font-bold">PrimePicks</span> (&quot;The Hub&quot;), you accept and agree to be strictly bound by the terms and provisions of this operational agreement.
                    </p>

                    <div className="space-y-12">
                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4">
                                <span className="text-accent">01.</span> Informational Bounds
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12">
                                The content hosted on PrimePicks is provided for informational indexing purposes only. Product prices, features, and availability can fluctuate rapidly on our provider, Amazon. While we strive for absolute accuracy in data generation, we do not warrant that product descriptions, pricing, or other content on this site is entirely accurate, complete, reliable, or current in real-time.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">02.</span> Affiliate Commission Structure
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12 border-l-4 border-accent">
                                PrimePicks operates as a participant in the Amazon Services LLC Associates Protocol. If you click on an outbound affiliate link and make an acquisition, we may receive a percentage-based commission. This calculation comes at no additional cost to you and supports our ongoing server operations.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">03.</span> External Nodes
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12">
                                Our architecture utilizes links to external platforms (primarily Amazon). We cannot govern the content, terms of use, privacy policies, or practices of any third-party websites. You acknowledge and agree that we shall not be responsible or liable for any damage or loss caused by the execution of any transaction derived from an external site.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">04.</span> Liability Cap
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12">
                                Under no circumstances shall PrimePicks, its officers, or operators be liable for any direct, indirect, incidental, special, or consequential damages resulting from your navigation of this index or any equipment acquired through outbound links. Execution of purchase is fully assumed liability on the part of the user.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
