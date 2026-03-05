import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="bg-accent text-background p-6 border-[4px] border-foreground shadow-neo mb-8 rotate-3">
                <AlertCircle className="w-16 h-16" />
            </div>

            <h1 className="font-heading text-6xl md:text-8xl font-black text-foreground tracking-tighter uppercase mb-4">
                404 // INDEX LOST
            </h1>

            <p className="font-heading text-xl text-foreground/60 uppercase tracking-widest max-w-md mb-12">
                The requested entry does not exist in our hardware logs.
            </p>

            <Link
                href="/"
                className="group flex items-center gap-4 bg-foreground text-background px-8 py-4 font-heading text-xl uppercase tracking-widest hover:bg-accent hover:shadow-neo transition-all active:translate-y-1"
            >
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" />
                Return to Neutral Zone
            </Link>

            <div className="mt-16 font-mono text-[10px] text-foreground/30 uppercase tracking-[0.3em]">
                Error Code: ERR_ENTRY_NOT_FOUND_404
            </div>
        </div>
    );
}
