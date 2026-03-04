"use client";

import { useState } from "react";
import { Brain, ArrowRight, Loader2, CheckCircle2, XCircle, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AIDecisionMaker({ product, allProducts }) {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState("form"); // form, loading, result
    const [useCase, setUseCase] = useState("");
    const [budget, setBudget] = useState("");
    const [verdict, setVerdict] = useState(null);

    const handleAnalyze = (e) => {
        e.preventDefault();
        if (!useCase || !budget) return;

        setStep("loading");

        // Simulate AI Processing Time
        setTimeout(() => {
            // MOCKED AI LOGIC (Ready to be replaced with real OpenAI/Gemini fetch call)
            // In production: const response = await fetch('/api/analyze', { method: 'POST', body: JSON.stringify({ product, useCase, budget }) })

            // For the mock, we decide if it's "Recommended" based on if budget > 50000 or a random flip. 
            // We'll make it contextually interesting based on the mock data.
            const isExpensive = product.price > 30000;
            const userBudgetNum = parseInt(budget.replace(/[^0-9]/g, "")) || 0;

            // Simple mock logic: if budget is low and product is expensive -> rejected
            const isRecommended = !(isExpensive && userBudgetNum > 0 && userBudgetNum < 30000);

            // Find an alternative from the same category
            const alternative = allProducts.find(p => p.category === product.category && p.id !== product.id);

            setVerdict({
                recommended: isRecommended,
                reasoning: isRecommended
                    ? `Based on your need for "${useCase}", the ${product.title} is an excellent match. It perfectly aligns with your requirements and falls safely within sensible parameters for this tier of hardware.`
                    : `You mentioned needing this for "${useCase}" with a tight budget. The ${product.title} is overkill and over budget for your needs. The premium materials will not benefit your specific use case.`,
                alternative: !isRecommended ? alternative : null
            });

            setStep("result");
        }, 2500);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full mt-8 bg-card hover:bg-surface-dim border-[3px] border-foreground shadow-[6px_6px_0px_0px_currentColor] text-foreground p-6 flex items-center justify-between group transition-all active:translate-y-1 active:shadow-none"
            >
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-accent text-background rounded-full animate-pulse group-hover:animate-none group-hover:rotate-180 transition-all duration-500">
                        <Brain className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-start pr-6 block text-left">
                        <span className="font-heading text-lg lg:text-xl uppercase tracking-tighter mix-blend-difference block text-left">Help Me Decide (AI)</span>
                        <span className="font-mono text-[10px] md:text-xs text-foreground/60 uppercase tracking-widest mt-1 hidden sm:block">Run algorithmic profile matching</span>
                    </div>
                </div>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
        );
    }

    return (
        <div className="w-full mt-8 border-[3px] border-foreground bg-card shadow-neo relative overflow-hidden animate-entrance">
            <div className="bg-foreground text-background p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-accent" />
                    <h3 className="font-heading text-base uppercase tracking-widest">Neural Advisor</h3>
                </div>
                <button onClick={() => { setIsOpen(false); setStep("form"); setVerdict(null); }} className="text-background/50 hover:text-accent font-mono text-[10px] uppercase transition-colors">
                    [ Close ]
                </button>
            </div>

            <div className="p-6">
                {step === "form" && (
                    <form onSubmit={handleAnalyze} className="animate-fade">
                        <p className="font-mono text-sm uppercase text-foreground/80 mb-6 leading-relaxed">
                            Supply context parameters. The advisor will evaluate if <strong className="text-foreground">{product.title}</strong> matches your specific operational requirements.
                        </p>

                        <div className="space-y-6">
                            <div>
                                <label className="block font-heading tracking-widest text-xs uppercase mb-2 text-foreground/60">1. Primary Use Case / Goal</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. 'I do heavy video editing' or 'Gym listening'"
                                    value={useCase}
                                    onChange={(e) => setUseCase(e.target.value)}
                                    className="w-full bg-surface-dim border-b-4 border-foreground p-4 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block font-heading tracking-widest text-xs uppercase mb-2 text-foreground/60">2. Maximum Budget (₹)</label>
                                <input
                                    type="number"
                                    required
                                    placeholder="e.g. 50000"
                                    value={budget}
                                    onChange={(e) => setBudget(e.target.value)}
                                    className="w-full bg-surface-dim border-b-2 border-foreground p-3 font-mono text-sm focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-accent text-background font-heading text-base tracking-tighter uppercase p-4 hover:bg-foreground transition-crisp flex justify-center items-center gap-2"
                            >
                                <Zap className="w-5 h-5" /> Run AI Analysis
                            </button>
                        </div>
                    </form>
                )}

                {step === "loading" && (
                    <div className="flex flex-col items-center justify-center py-12 animate-fade">
                        <Loader2 className="w-12 h-12 text-accent animate-spin mb-6" />
                        <h4 className="font-heading text-2xl uppercase tracking-tighter text-foreground text-center">Crunching Data</h4>
                        <p className="font-mono text-xs uppercase text-foreground/50 mt-2 text-center animate-pulse">Running semantic comparison against {allProducts.length} registry items...</p>
                    </div>
                )}

                {step === "result" && verdict && (
                    <div className="animate-fade">
                        <div className={`p-6 border-l-8 mb-8 ${verdict.recommended ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
                            <div className="flex items-center gap-4 mb-4">
                                {verdict.recommended ? <CheckCircle2 className="w-8 h-8 text-green-500" /> : <XCircle className="w-8 h-8 text-red-500" />}
                                <h4 className="font-heading text-2xl tracking-tighter uppercase">
                                    {verdict.recommended ? 'Algorithm Verified' : 'Not Recommended'}
                                </h4>
                            </div>
                            <p className="font-mono text-sm leading-relaxed uppercase text-foreground/80">
                                {verdict.reasoning}
                            </p>
                        </div>

                        {!verdict.recommended && verdict.alternative && (
                            <div className="mt-8 border-t-2 border-dashed border-border/50 pt-6">
                                <h5 className="font-heading text-xs text-foreground/50 tracking-widest uppercase mb-4">Superior Alternative Found</h5>
                                <div className="border-[3px] border-foreground p-4 flex items-center gap-4 bg-surface-dim group hover:bg-card transition-crisp">
                                    <div className="w-20 h-20 relative bg-card border-[2px] border-foreground shrink-0">
                                        <Image src={verdict.alternative.image} alt={verdict.alternative.title} fill className="object-contain p-2 mix-blend-multiply" />
                                    </div>
                                    <div className="flex-1">
                                        <h6 className="font-heading text-lg tracking-tight uppercase leading-none mb-2">{verdict.alternative.title}</h6>
                                        <span className="font-mono text-xs text-accent uppercase tracking-widest">₹{verdict.alternative.price.toLocaleString()}</span>
                                    </div>
                                    <Link
                                        href={`/product/${verdict.alternative.id}`}
                                        className="bg-foreground text-background p-4 hover:bg-accent transition-crisp shrink-0"
                                    >
                                        <ArrowRight className="w-6 h-6" />
                                    </Link>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={() => { setIsOpen(false); setStep("form"); setVerdict(null); }}
                            className="mt-8 font-mono text-xs tracking-widest uppercase text-foreground/50 hover:text-foreground transition-colors border-b border-foreground/50 pb-1"
                        >
                            ← Run Another Analysis
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
