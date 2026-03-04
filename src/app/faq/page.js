"use client";

import { useState } from "react";
import { ChevronDown, MessageSquare } from "lucide-react";

const faqs = [
    {
        question: "How do you choose which products to feature?",
        answer: "We use a rigorous data-driven approach. We analyze verified purchase reviews, study product specifications, and compare historical price data. We bypass fake reviews by cross-referencing multiple data points to assure we only recommend items of genuine high quality."
    },
    {
        question: "Do you personally test every product?",
        answer: "While we test as many products as feasible, we cannot physically test thousands of items. Instead, we heavily rely on aggregating and analyzing thousands of verified user reviews, expert opinions around the web, and strict feature criteria to determine the actual value of a product."
    },
    {
        question: "Why do prices change when I click through to Amazon?",
        answer: "Amazon's pricing algorithm changes prices constantly based on demand, inventory, and automated competitive pricing. While we update our prices frequently, an item's price may change between the time we feature it and the time you click. The price on the Amazon website is final."
    },
    {
        question: "How does PrimePicks make money?",
        answer: "We are purely supported through affiliate commissions. If you click a link on our site and purchase an item, Amazon pays us a small percentage from their profit. This costs you absolutely nothing extra."
    },
    {
        question: "Can I submit my product to be featured?",
        answer: "We do not sell placements or accept sponsored spots. If you believe your product deserves a spot on our list, you can send it to us via the Contact page for purely objective review, but we guarantee absolutely no placement."
    }
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background min-h-screen">
            <div className="w-full border-b-[8px] border-foreground py-20 lg:py-32 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col animate-entrance border-b-4 border-foreground pb-8">
                    <span className="font-heading text-xl md:text-2xl uppercase tracking-widest text-accent mb-4 block">
                        Knowledge Base
                    </span>
                    <h1 className="font-heading text-5xl md:text-[6rem] leading-[0.8] font-black text-foreground uppercase tracking-tighter mix-blend-difference mb-4">
                        INDEX FAQ.
                    </h1>
                </div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16 w-full max-w-4xl relative z-20">
                <div className="flex flex-col border-4 border-foreground p-8 md:p-12 shadow-neo animate-entrance delay-200 bg-card">
                    <div className="flex items-center gap-4 mb-12 border-b-4 border-foreground pb-6">
                        <MessageSquare className="w-8 h-8 text-accent" />
                        <h2 className="font-heading text-3xl uppercase tracking-tighter text-foreground">
                            Operational Queries
                        </h2>
                    </div>

                    <div className="flex flex-col gap-0 border-l-4 border-foreground pl-6 md:pl-10">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`border-b-4 overflow-hidden transition-all duration-300 ${openIndex === index ? "border-accent bg-surface-dim/50" : "border-border/50 bg-transparent hover:bg-surface-dim/20"
                                    }`}
                            >
                                <button
                                    className="w-full text-left py-6 px-4 flex items-center justify-between font-heading text-xl uppercase tracking-tighter text-foreground focus:outline-none"
                                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                >
                                    {faq.question}
                                    <ChevronDown className={`w-6 h-6 text-foreground transition-transform duration-300 flex-shrink-0 ${openIndex === index ? "rotate-180 text-accent" : ""}`} />
                                </button>
                                <div
                                    className={`px-4 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <p className="font-mono text-sm leading-relaxed text-foreground/80 uppercase">
                                        {'//'} {faq.answer}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
