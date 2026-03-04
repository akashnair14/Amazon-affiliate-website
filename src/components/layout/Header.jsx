"use client";

import Link from "next/link";
import { Search, Menu, X, Sun, Moon, ChevronDown, Package2 } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const { theme, setTheme, systemTheme } = useTheme();
    const pathname = usePathname();
    const router = useRouter();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
            setMobileMenuOpen(false);
            setSearchQuery("");
        }
    };

    const isDark = theme === "dark" || (theme === "system" && systemTheme === "dark");

    useEffect(() => {
        const timeout = setTimeout(() => setMounted(true), 0);
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => {
            clearTimeout(timeout);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const navLinks = [
        { name: "TECH", href: "/category/tech" },
        { name: "HOME", href: "/category/home" },
        { name: "KITCHEN", href: "/category/kitchen" },
        { name: "FITNESS", href: "/category/fitness" },
        { name: "AUDIO", href: "/category/audio" },
        { name: "OUTDOOR", href: "/category/outdoor" },
        { name: "LIFESTYLE", href: "/category/lifestyle" },
        { name: "WORKSPACE", href: "/category/workspace" },
    ];

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-crisp duration-500 border-b-4 border-foreground ${scrolled
                ? "bg-background/90 backdrop-blur-xl shadow-neo"
                : "bg-background"
                }`}
        >
            <div className="flex h-20 items-stretch">
                {/* Logo Block */}
                <div className="flex items-center justify-center border-r-4 border-foreground px-6 md:px-10 bg-accent text-background transition-colors hover:bg-foreground group">
                    <Link href="/" className="font-heading text-2xl md:text-3xl font-black tracking-tighter uppercase group-hover:text-accent transition-colors">
                        Prime
                        <br />
                        Picks
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex flex-1 items-stretch z-50">
                    <div className="group relative flex items-stretch border-r-4 border-border/50">
                        <button className="flex items-center justify-center px-6 2xl:px-8 font-heading tracking-[0.2em] text-sm uppercase transition-crisp hover:bg-surface-dim hover:text-accent group-hover:bg-foreground group-hover:text-background h-full">
                            <Package2 className="w-5 h-5 mr-3" />
                            ALL DEPARTMENTS
                            <ChevronDown className="w-4 h-4 ml-3 group-hover:rotate-180 transition-transform duration-300" />
                        </button>

                        {/* Mega Dropdown */}
                        <div className="absolute top-full left-0 w-[400px] bg-background border-r-4 border-b-4 border-l-4 border-foreground shadow-neo pointer-events-none opacity-0 translate-y-4 group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 transition-crisp duration-300 flex flex-col">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center w-full px-8 py-5 border-b-2 border-border/50 font-heading tracking-[0.2em] text-sm uppercase transition-crisp hover:pl-12 hover:bg-accent hover:text-background ${pathname === link.href ? "text-accent bg-surface-dim" : "text-foreground"}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Access Top 3 */}
                    <div className="hidden xl:flex items-stretch">
                        {navLinks.slice(0, 3).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`flex items-center justify-center px-6 border-r-2 border-border/50 font-heading tracking-[0.2em] text-sm uppercase transition-crisp ${pathname === link.href ? "bg-foreground text-background" : "hover:bg-surface-dim text-foreground text-foreground/80"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </nav>

                {/* Actions */}
                <div className="hidden lg:flex items-stretch border-l-4 border-foreground">
                    <form onSubmit={handleSearch} className="relative group flex items-center px-4 lg:px-6">
                        <Search className="absolute left-10 w-4 h-4 text-foreground transition-colors group-focus-within:text-accent" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="SEARCH INDEX..."
                            className="h-10 w-48 border-b-2 border-border bg-transparent pl-10 pr-2 pb-1 font-heading text-xs tracking-widest text-foreground focus:outline-none focus:border-foreground transition-crisp rounded-none"
                        />
                    </form>
                    {/* Theme Toggle */}
                    {mounted && (
                        <button
                            onClick={() => setTheme(isDark ? "light" : "dark")}
                            className="relative flex items-center justify-center w-20 bg-foreground border-l-4 border-foreground hover:bg-accent transition-crisp group overflow-hidden"
                            aria-label="Toggle theme"
                        >
                            <Sun className={`h-6 w-6 absolute transition-all duration-500 ease-in-out text-background ${isDark ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 rotate-90"}`} />
                            <Moon className={`h-6 w-6 absolute transition-all duration-500 ease-in-out text-background ${isDark ? "opacity-0 scale-50 -rotate-90" : "opacity-100 scale-100 rotate-0"}`} />
                        </button>
                    )}
                </div>

                {/* Mobile actions */}
                <div className="flex items-center xl:hidden ml-auto">
                    {mounted && (
                        <button
                            onClick={() => setTheme(isDark ? "light" : "dark")}
                            className="relative flex items-center justify-center w-16 h-full border-l-4 border-foreground bg-surface-dim transition-colors overflow-hidden"
                            aria-label="Toggle theme"
                        >
                            <Sun className={`h-6 w-6 absolute transition-all duration-500 ease-in-out text-amber-500 ${isDark ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 rotate-90"}`} />
                            <Moon className={`h-6 w-6 absolute transition-all duration-500 ease-in-out text-blue-500 ${isDark ? "opacity-0 scale-50 -rotate-90" : "opacity-100 scale-100 rotate-0"}`} />
                        </button>
                    )}
                    <button className="h-full px-6 bg-foreground text-background hover:bg-accent transition-crisp border-l-4 border-background" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="xl:hidden border-t-4 border-foreground bg-background p-8 space-y-8 absolute w-full shadow-neo animate-entrance">
                    <form onSubmit={handleSearch} className="relative flex items-center">
                        <Search className="absolute left-0 w-6 h-6 text-foreground" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="SEARCH CURRENT REGISTRY"
                            className="h-16 w-full border-b-4 border-foreground bg-transparent pl-12 pr-4 font-heading text-lg tracking-widest focus:outline-none focus:border-accent rounded-none"
                        />
                    </form>
                    <nav className="flex flex-col gap-0 border-l-4 border-foreground pl-6 border-dashed">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`font-heading text-3xl tracking-tighter uppercase p-4 hover:pl-8 transition-crisp ${pathname === link.href ? "text-accent bg-surface-dim" : "text-foreground"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
