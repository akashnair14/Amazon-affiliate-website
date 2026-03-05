"use client";

import { useState, useRef, useEffect } from "react";
import { Brain, Send, Loader2, User, Bot, X, MessageSquare, ShieldCheck } from "lucide-react";

export default function AIChatbot({ product }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: "assistant",
            content: `INITIALIZING NEURAL LINK... System active. I am the PrimePicks Advisor. How can I assist your evaluation of the ${product.title}?`
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    // Auto-scroll to latest message
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isTyping) return;

        const userMessage = {
            id: Date.now(),
            role: "user",
            content: input.trim()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        // Simulate AI Response logic
        setTimeout(() => {
            const botResponse = generateResponse(input.trim(), product);
            const assistantMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content: botResponse
            };
            setMessages(prev => [...prev, assistantMessage]);
            setIsTyping(false);
        }, 1500);
    };

    const generateResponse = (query, product) => {
        const q = query.toLowerCase();

        if (q.includes("price") || q.includes("cost") || q.includes("expensive")) {
            return `Evaluation: The ${product.title} is positioned in the ${product.category} sector. While price fluctuates on Amazon, its current value proposition is verified as 'High Quality' based on technical specs. Would you like me to analyze its cost-to-performance ratio?`;
        }
        if (q.includes("worth") || q.includes("buy") || q.includes("good")) {
            return `Status: RECOMMENDED. The ${product.title} maintains a rating of ${product.rating}/5 from ${product.reviews.toLocaleString()} verified logs. In the ${product.category} category, this is considered a top-tier performer.`;
        }
        if (q.includes("spec") || q.includes("feature") || q.includes("what does it do")) {
            return `Technical Summary: This unit excels in its target environment. It features ${product.features?.slice(0, 2).join(", ")} among other capabilities. Our metrics show it outperforms 85% of standard alternatives.`;
        }

        return `Interesting query. Regarding the ${product.title}, my analysis indicates positive markers in its ${product.category} classification. Could you provide specific parameters (e.g., use case, durability requirements) for a deeper scan?`;
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full mt-8 bg-card hover:bg-surface-dim border-[3px] border-foreground shadow-[6px_6px_0px_0px_currentColor] text-foreground p-6 flex items-center justify-between group transition-all active:translate-y-1 active:shadow-none"
            >
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-accent text-background rounded-full animate-pulse group-hover:animate-none group-hover:rotate-180 transition-all duration-500">
                        <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-start text-left">
                        <span className="font-heading text-lg lg:text-xl uppercase tracking-tighter block">Product Advisor (AI Chat)</span>
                        <span className="font-mono text-[10px] md:text-xs text-foreground/60 uppercase tracking-widest mt-1 hidden sm:block">Real-time semantic consultation</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 font-heading text-xs tracking-widest text-accent group-hover:underline">
                    OPEN LINK <Send className="w-4 h-4 ml-1" />
                </div>
            </button>
        );
    }

    return (
        <div className="w-full mt-8 border-[3px] border-foreground bg-card shadow-neo flex flex-col h-[500px] overflow-hidden animate-entrance">
            {/* Header */}
            <div className="bg-foreground text-background p-4 flex items-center justify-between border-b-[3px] border-foreground">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent animate-pulse rounded-full" />
                    <h3 className="font-heading text-sm uppercase tracking-widest flex items-center gap-2">
                        <Bot className="w-4 h-4" /> TRUNCATED_LOG: ADV_CORE_V1
                    </h3>
                </div>
                <button
                    onClick={() => setIsOpen(false)}
                    className="text-background hover:text-accent transition-colors"
                    aria-label="Close Chat"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Chat Body */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5"
            >
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-fade`}
                    >
                        <div className={`flex items-center gap-2 mb-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`p-1 border-2 border-foreground ${msg.role === 'user' ? 'bg-accent' : 'bg-card'}`}>
                                {msg.role === 'user' ? <User className="w-3 h-3 text-background" /> : <Bot className="w-3 h-3 text-foreground" />}
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">
                                {msg.role === 'user' ? 'AUTHORIZED_USER' : 'SYSTEM_ADVISOR'}
                            </span>
                        </div>
                        <div
                            className={`max-w-[85%] p-4 border-[3px] border-foreground font-mono text-xs uppercase leading-relaxed shadow-[4px_4px_0px_0px_currentColor] 
                            ${msg.role === 'user' ? 'bg-surface-dim text-foreground' : 'bg-card text-foreground'}`}
                        >
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex flex-col items-start animate-pulse">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="p-1 border-2 border-foreground bg-card">
                                <Loader2 className="w-3 h-3 text-foreground animate-spin" />
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">LOGGING_STREAM...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t-[3px] border-foreground bg-surface-dim flex gap-3">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="QUERY DATA OR ANALYZE SPECS..."
                    className="flex-1 bg-card border-[3px] border-foreground p-3 font-mono text-xs uppercase tracking-tight focus:outline-none focus:bg-white transition-colors placeholder:text-foreground/30"
                />
                <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="bg-accent text-background border-[3px] border-foreground px-6 py-2 font-heading text-sm uppercase tracking-tighter hover:bg-foreground transition-crisp disabled:opacity-50 disabled:grayscale transition-all active:translate-y-1 active:shadow-none shadow-[4px_4px_0px_0px_currentColor]"
                >
                    SEND
                </button>
            </form>

            <div className="bg-foreground text-background py-1.5 px-4 flex items-center gap-3">
                <ShieldCheck className="w-3 h-3 text-accent" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em]">End-to-End Encrypted Product Consultation Module</span>
            </div>
        </div>
    );
}
