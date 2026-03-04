export const metadata = {
    title: "Privacy Policy",
    description: "Learn how PrimePicks handles your data and protects your privacy.",
};

export default function PrivacyPage() {
    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background min-h-screen">
            <div className="w-full border-b-[8px] border-foreground py-20 lg:py-32 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col animate-entrance border-b-4 border-foreground pb-8">
                    <span className="font-heading text-xl md:text-2xl uppercase tracking-widest text-accent mb-4 block">
                        Legal Documentation
                    </span>
                    <h1 className="font-heading text-5xl md:text-[6rem] leading-[0.8] font-black text-foreground uppercase tracking-tighter mix-blend-difference mb-4">
                        PRIVACY.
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
                        At <span className="text-accent font-bold">PrimePicks</span>, we are committed to protecting your privacy. This document bounds what information we collect, how we use it, and your rights concerning your personal data payload.
                    </p>

                    <div className="space-y-12">
                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4">
                                <span className="text-accent">01.</span> Data Collection
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase mb-4 pl-12">
                                We collect a limited amount of metric data needed to provide our service:
                            </p>
                            <ul className="flex flex-col gap-4 pl-12">
                                <li className="flex gap-4 font-mono text-sm text-foreground/80 uppercase">
                                    <span className="text-accent">]</span> <strong>Usage Data:</strong> We collect non-personally identifiable analytical data (such as browser type, pages visited) to improve our interface architecture.
                                </li>
                                <li className="flex gap-4 font-mono text-sm text-foreground/80 uppercase">
                                    <span className="text-accent">]</span> <strong>Cookies:</strong> We use cookies primarily for affiliate tracking. Specifically, Amazon Associates utilizes cookies to track referrals across our index links.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">02.</span> Metric Utilization
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase mb-4 pl-12">
                                The data payload is strictly used to:
                            </p>
                            <ul className="flex flex-col gap-4 pl-12">
                                <li className="flex gap-4 font-mono text-sm text-foreground/80 uppercase">
                                    <span className="text-accent">]</span> Understand which registry items are popular to refine our curation process.
                                </li>
                                <li className="flex gap-4 font-mono text-sm text-foreground/80 uppercase">
                                    <span className="text-accent">]</span> Credit referred purchases properly via the Amazon Affiliate Program Protocol.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">03.</span> External Nodes
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12 border-l-4 border-accent">
                                Our site is primarily composed of affiliate links directing you to Amazon.com. Once you click a link and leave the PrimePicks perimeter, you are subject to the privacy policy of the destination website. We strongly encourage review of Amazon&apos;s external policies.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground mb-4 flex items-center gap-4 border-t-4 border-border/50 pt-8">
                                <span className="text-accent">04.</span> Data Security
                            </h2>
                            <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase pl-12">
                                We prioritize the security of our users. We do not store sensitive user data (like passwords or credit card numbers) since no transactional endpoints exist locally on PrimePicks.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
