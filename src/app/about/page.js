export const metadata = {
    title: "About Us",
    description: "Learn about PrimePicks and how we curate the absolute best products on Amazon saving you time and money.",
};

export default function AboutPage() {
    return (
        <div className="py-20 container mx-auto px-4 max-w-4xl animate-entrance">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-8 text-center">About PrimePicks</h1>
            <div className="prose prose-lg dark:prose-invert mx-auto text-foreground/80 leading-relaxed font-medium">
                <p className="mb-6">
                    Welcome to <strong>PrimePicks</strong>, your ultimate destination for discovering top-rated, highly-vetted products available on Amazon.
                </p>
                <div className="bg-surface-dim p-8 rounded-3xl border border-border my-10 shadow-sm text-foreground">
                    <h2 className="text-2xl font-bold mb-4 mt-0 tracking-tight">Our Mission</h2>
                    <p className="mb-0">
                        Shopping online can be overwhelming. There are millions of products, fake reviews, and questionable sellers. We created PrimePicks to cut through the noise. Our mission is to hand-curate the absolute best items across tech, home, kitchen, and fitness—so you can buy with confidence and save countless hours of research.
                    </p>
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground tracking-tight">How We Choose</h3>
                <ul className="space-y-4 mb-8">
                    <li className="flex gap-3">
                        <span className="text-accent font-bold">1.</span>
                        <span><strong>Data-Driven Filtering:</strong> We analyze verified purchase data, star ratings, and review consistency to flag top performers.</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-accent font-bold">2.</span>
                        <span><strong>Expert Validation:</strong> Our editors verify feature lists against actual user experiences. We highlight the real pros and cons without the fluff.</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-accent font-bold">3.</span>
                        <span><strong>Value Assessment:</strong> We only recommend products where the durability and features strongly justify the price point.</span>
                    </li>
                </ul>
                <p>
                    As an Amazon Associate, we earn from qualifying purchases. This helps keep our site running and our reviews completely independent and unbiased. We never accept payment from brands to feature their products.
                </p>
            </div>
        </div>
    );
}
