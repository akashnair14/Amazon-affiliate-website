"use client";

import { useState, useRef, useEffect } from "react";
import { Brain, Send, Loader2, User, Bot, X, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";

export default function AIChatbot({ product }) {
    const [isOpen, setIsOpen] = useState(false);
    const [showTip, setShowTip] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: "assistant",
            content: `Hello! I am your PrimePicks Shopping Assistant. How can I help you with the ${product.title}?`
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    // Show persistent hint after a delay
    useEffect(() => {
        const timer = setTimeout(() => setShowTip(true), 3000);
        return () => clearTimeout(timer);
    }, []);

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

    return (
        <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-4 pointer-events-none">
            {/* Pop-up Hint bubble */}
            {!isOpen && showTip && (
                <div className="pointer-events-auto animate-bounce bg-foreground text-background px-4 py-3 border-[3px] border-accent shadow-neo relative mb-2 max-w-[200px]">
                    Confused? Ask me anything about this product.
                    {/* Speech bubble arrow */}
                    <div className="absolute -bottom-[11px] right-6 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-accent"></div>
                    <button
                        onClick={() => setShowTip(false)}
                        className="absolute -top-2 -left-2 bg-accent text-background rounded-full p-0.5 border-2 border-foreground"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="pointer-events-auto w-[320px] sm:w-[380px] border-[3px] border-foreground bg-card shadow-neo flex flex-col h-[500px] overflow-hidden animate-entrance">
                    {/* Header */}
                    <div className="bg-foreground text-background p-4 flex items-center justify-between border-b-[3px] border-foreground">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-accent animate-pulse rounded-full" />
                            <h3 className="font-heading text-sm uppercase tracking-widest flex items-center gap-2">
                                <Bot className="w-4 h-4" /> BOT_ADVISOR
                            </h3>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-background hover:text-accent transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Chat Body */}
                    <div
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5"
                    >
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} animate-fade`}
                            >
                                <div className={`flex items-center gap-2 mb-1 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <span className="font-mono text-[9px] uppercase tracking-widest text-foreground/50">
                                        {msg.role === 'user' ? 'USER' : 'ADVISOR'}
                                    </span>
                                </div>
                                <div
                                    className={`max-w-[90%] p-3 border-[2px] border-foreground font-mono text-[11px] uppercase leading-relaxed shadow-[3px_3px_0px_0px_currentColor] 
                                    ${msg.role === 'user' ? 'bg-surface-dim' : 'bg-card'}`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex flex-col items-start animate-pulse">
                                <div className="p-1 border-2 border-foreground bg-card">
                                    <Loader2 className="w-3 h-3 text-foreground animate-spin" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSend} className="p-3 border-t-[3px] border-foreground bg-surface-dim flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="ASK SOMETHING..."
                            className="flex-1 bg-card border-[2px] border-foreground p-2 font-mono text-[11px] uppercase tracking-tight focus:outline-none focus:bg-white"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            className="bg-accent text-background border-[2px] border-foreground px-4 font-heading text-xs uppercase hover:bg-foreground disabled:opacity-50 transition-all active:translate-y-1 shadow-[2px_2px_0px_0px_currentColor]"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            )}

            {/* Floating Trigger Button */}
            {!isOpen && (
                <button
                    onClick={() => {
                        setIsOpen(true);
                        setShowTip(false);
                    }}
                    className="pointer-events-auto bg-accent hover:bg-foreground text-background p-4 rounded-full border-[3px] border-foreground shadow-neo transition-all active:translate-y-1 active:shadow-none animate-bounce"
                    aria-label="Open Advisor"
                >
                    <Bot className="w-8 h-8" />
                </button>
            )}
        </div>
    );
}
