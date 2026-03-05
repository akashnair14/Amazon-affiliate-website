import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function Footer() {
    const footerLinks = [
        {
            title: "Departments",
            links: [
                { name: "Mobiles & Tech", href: "/category/mobiles" },
                { name: "Electronics", href: "/category/electronics" },
                { name: "Home & Kitchen", href: "/category/home-kitchen" },
                { name: "Fashion Index", href: "/category/fashion" },
                { name: "Sports & Fitness", href: "/category/sports-fitness" },
            ]
        },
        {
            title: "Company",
            links: [
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
                { name: "Careers", href: "#" },
                { name: "FAQ", href: "/faq" },
            ]
        },
        {
            title: "Legal",
            links: [
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" },
                { name: "Disclaimer", href: "/disclaimer" },
            ]
        }
    ];

    return (
        <footer className="w-full bg-surface-dim border-t border-border mt-auto pt-16 pb-8">
            <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-2 group mb-6">
                            <div className="bg-accent text-accent-foreground p-1.5 rounded-lg shadow-sm">
                                <ShoppingBag className="w-5 h-5" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-foreground">
                                PrimePicks
                            </span>
                        </Link>

                        <p className="text-foreground/60 mb-6 max-w-md text-sm leading-relaxed">
                            Discover the best deals and top-rated products carefully curated for you. PrimePicks simplifies your shopping by aggregating genuine reviews and exclusive discounts across top Amazon categories.
                        </p>
                        <div className="text-[11px] text-foreground/50 p-4 bg-background border border-border rounded-xl">
                            <span className="font-semibold block mb-1 text-foreground/80">Affiliate Disclosure:</span>
                            As an Amazon Associate, we earn from qualifying purchases. This means we may earn a small commission when you buy through our links, at absolutely no extra cost to you.
                        </div>
                    </div>

                    {footerLinks.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-foreground mb-6">{section.title}</h3>
                            <ul className="space-y-3 text-sm text-foreground/60 font-medium">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="hover:text-accent transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-foreground/50 w-full">
                    <p>&copy; {new Date().getFullYear()} PrimePicks. All rights reserved.</p>
                    <div className="mt-4 md:mt-0 flex gap-4">
                        <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
                        <Link href="/disclaimer" className="hover:text-foreground transition-colors">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
