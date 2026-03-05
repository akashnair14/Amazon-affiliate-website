import { Unbounded, Urbanist } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const unbounded = Unbounded({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

const urbanist = Urbanist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "PrimePicks — The Curated Amazon Collection",
    template: "%s | PrimePicks",
  },
  description: "An editorial catalogue of highly curated, and premium Amazon finds. Discover hand-picked gear with verified logs.",
  keywords: ["Amazon Finds", "Curated Products", "Tech Gadgets", "Premium Home Gear"],
  authors: [{ name: "PrimePicks Team" }],
  creator: "PrimePicks",
  publisher: "PrimePicks",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://primepicks.com",
    siteName: "PrimePicks",
    title: "PrimePicks — The Curated Amazon Collection",
    description: "An editorial catalogue of highly curated, and premium Amazon finds.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PrimePicks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimePicks — Curated Amazon Collection",
    description: "Hand-picked Amazon gear.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${unbounded.variable} ${urbanist.variable} font-body antialiased min-h-screen flex flex-col bg-background text-foreground`}>
        {/* Atmospheric noise and gradient layers */}
        <div className="fixed inset-0 pointer-events-none noise-overlay z-50"></div>
        <div className="fixed inset-0 pointer-events-none bg-gradient-radial from-background/0 to-background z-[-1]"></div>
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-accent/10 blur-[120px] rounded-full pointer-events-none z-[-2]"></div>

        <ThemeProvider>
          <Header />
          <main className="flex-1 w-full flex flex-col items-center relative z-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
