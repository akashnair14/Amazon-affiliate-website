"use client";

import { useState } from "react";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

export default function ContactPage() {
    const [status, setStatus] = useState("idle");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        // Spam prevention: Check honeypot
        if (formData.get("bot-field")) {
            console.warn("Bot detected.");
            return;
        }

        setStatus("loading");

        // Simulating network request for now
        setTimeout(() => {
            setStatus("success");
            e.target.reset();
        }, 1200);
    };

    return (
        <div className="w-full flex flex-col items-center pb-20 bg-background min-h-screen">
            <div className="w-full border-b-[8px] border-foreground py-20 lg:py-32 bg-surface-dim relative overflow-hidden">
                <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col animate-entrance border-b-4 border-foreground pb-8">
                    <span className="font-heading text-xl md:text-2xl uppercase tracking-widest text-accent mb-4 block">
                        Direct Communication
                    </span>
                    <h1 className="font-heading text-6xl md:text-[6rem] leading-[0.8] font-black text-foreground uppercase tracking-tighter mix-blend-difference mb-4">
                        CONTACT.
                    </h1>
                </div>
                <div className="absolute inset-0 noise-overlay pointer-events-none z-0"></div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16 w-full max-w-4xl relative z-20">
                {status === "success" ? (
                    <div className="bg-foreground text-background p-12 border-l-[12px] border-accent shadow-neo flex flex-col items-center text-center animate-entrance">
                        <CheckCircle2 className="w-20 h-20 text-accent mb-6" />
                        <h2 className="font-heading text-3xl md:text-4xl uppercase tracking-tighter mb-4 mix-blend-difference">
                            Transmission Received
                        </h2>
                        <p className="font-mono text-sm uppercase tracking-widest opacity-70 mb-8 border-b border-background/20 pb-8">
                            [ System Status: Acknowledged. Response pending. ]
                        </p>
                        <button
                            onClick={() => setStatus("idle")}
                            className="bg-transparent border-4 border-background hover:bg-background hover:text-foreground text-background font-heading text-xl px-10 py-5 uppercase transition-crisp flex items-center gap-4"
                        >
                            SUBMIT ANOTHER <ArrowUpRight className="w-6 h-6" />
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-8 bg-card border-4 border-foreground p-8 md:p-12 shadow-neo animate-entrance delay-200">
                        {/* Honeypot field for spam prevention */}
                        <div className="hidden" aria-hidden="true">
                            <input type="text" name="bot-field" tabIndex="-1" autoComplete="off" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="font-heading text-xl uppercase tracking-tighter text-foreground">First Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full bg-background border-b-4 border-foreground px-4 py-4 focus:outline-none focus:border-accent focus:bg-surface-dim font-mono text-sm transition-colors rounded-none"
                                    placeholder="ENTER DESIGNATION"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="font-heading text-xl uppercase tracking-tighter text-foreground">Email Vector</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full bg-background border-b-4 border-foreground px-4 py-4 focus:outline-none focus:border-accent focus:bg-surface-dim font-mono text-sm transition-colors rounded-none"
                                    placeholder="CONTACT@DOMAIN.COM"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="subject" className="font-heading text-xl uppercase tracking-tighter text-foreground">Inquiry Classification</label>
                            <select
                                id="subject"
                                name="subject"
                                required
                                className="w-full bg-background border-b-4 border-foreground px-4 py-4 focus:outline-none focus:border-accent focus:bg-surface-dim font-mono text-sm uppercase transition-colors rounded-none appearance-none cursor-pointer"
                            >
                                <option value="general">General Inquiry</option>
                                <option value="partnership">Business Partnership</option>
                                <option value="support">System Support</option>
                                <option value="feedback">Index Feedback</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="font-heading text-xl uppercase tracking-tighter text-foreground">Transmission Payload</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={6}
                                className="w-full bg-background border-b-4 border-foreground px-4 py-4 focus:outline-none focus:border-accent focus:bg-surface-dim font-mono text-sm transition-colors resize-none rounded-none"
                                placeholder="INITIALIZE DATA STREAM..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="bg-foreground text-background hover:bg-accent hover:text-foreground font-heading text-2xl tracking-tighter px-10 py-6 uppercase transition-crisp shadow-neo-active hover:shadow-neo disabled:opacity-50 mt-4 flex justify-between items-center group"
                        >
                            {status === "loading" ? "TRANSMITTING..." : "DISPATCH SIGNAL"}
                            {!status && <ArrowUpRight className="w-8 h-8 group-hover:rotate-45 transition-transform" />}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
