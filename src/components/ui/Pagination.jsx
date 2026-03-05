"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-center gap-4 py-12 border-t-2 border-foreground border-dashed">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-4 border-[3px] border-foreground bg-surface-dim hover:bg-accent hover:text-background transition-all disabled:opacity-30 disabled:hover:bg-surface-dim disabled:hover:text-foreground shadow-neo active:translate-y-1 active:shadow-none"
            >
                <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i + 1}
                        onClick={() => onPageChange(i + 1)}
                        className={`w-12 h-12 border-[3px] border-foreground font-heading text-lg transition-all shadow-neo active:translate-y-1 active:shadow-none
                            ${currentPage === i + 1 ? 'bg-foreground text-background translate-y-1 shadow-none' : 'bg-card hover:bg-surface-dim'}
                        `}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-4 border-[3px] border-foreground bg-surface-dim hover:bg-accent hover:text-background transition-all disabled:opacity-30 disabled:hover:bg-surface-dim disabled:hover:text-foreground shadow-neo active:translate-y-1 active:shadow-none"
            >
                <ChevronRight className="w-6 h-6" />
            </button>
        </div>
    );
}
