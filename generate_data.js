const fs = require('fs');

const categories = [
    { slug: "tech", name: "Technologies", icon: "Monitor", keywords: ["technology", "gadgets", "electronics", "devices"] },
    { slug: "home", name: "Home Habitation", icon: "Home", keywords: ["interior", "furniture", "decor", "home"] },
    { slug: "kitchen", name: "Culinary Space", icon: "Coffee", keywords: ["kitchenware", "cooking", "appliances", "coffee"] },
    { slug: "fitness", name: "Physicality", icon: "Dumbbell", keywords: ["workout", "fitness", "gym", "dumbbells"] },
    { slug: "audio", name: "Acoustics", icon: "Headphones", keywords: ["headphones", "speakers", "audio", "sound"] },
    { slug: "outdoor", name: "Terrain", icon: "Compass", keywords: ["outdoors", "camping", "hiking", "gear"] },
    { slug: "lifestyle", name: "Elements", icon: "Watch", keywords: ["watch", "accessories", "lifestyle", "everyday"] },
    { slug: "workspace", name: "Productivity", icon: "Briefcase", keywords: ["desk", "office", "workspace", "productivity"] }
];

const brands = ["Sony", "Apple", "Bose", "Anker", "Logitech", "Ninja", "YETI", "HydroFlask", "Bowflex", "Garmin", "Samsung", "Dyson"];
const priceTiers = [29.99, 49.50, 89.00, 129.99, 249.00, 399.00, 599.00, 899.00];

let products = [];
let idCounter = 1;

for (const cat of categories) {
    // Generate 12 products per category
    for (let i = 1; i <= 12; i++) {
        const keyword = cat.keywords[i % cat.keywords.length];
        const brand = brands[(i + parseInt(cat.slug, 36)) % brands.length];
        const price = priceTiers[(i + idCounter) % priceTiers.length] + ((i * 3) % 10);
        const rating = 4.0 + (i % 10) / 10;

        let badges = [];
        if (i === 1) badges.push("Editor's Pick");
        else if (i === 2) badges.push("Trending");
        else if (i % 5 === 0) badges.push("Best Value");

        products.push({
            id: `prd_${idCounter}`,
            title: `${brand} High-Performance ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Model 00${i}`,
            price: price,
            rating: rating,
            reviews: (i * 1234 + idCounter * 43) % 45000 + 100,
            description: `A masterclass in industrial design and utility. This ${keyword} item exceeds contemporary standards providing unmatched durability and aesthetic supremacy.`,
            image: `https://images.unsplash.com/photo-${1650000000000 + idCounter * 1234567}?auto=format&fit=crop&q=80&w=800&category=${keyword}`, // Using arbitrary id to generate a semi-random unplash url structure. Note: Unsplash random by keyword works differently. I'll use source.unsplash.com equivalent or fixed IDs if possible.
            category: cat.slug,
            affiliateLink: `https://amazon.com/dp/B000000${idCounter}?tag=primepicks-20`,
            badges: badges,
            features: [
                "Industrial-grade materials",
                "Advanced performance metrics",
                "Minimalist architectural form"
            ],
            pros: ["Aesthetically superior", "Highly durable", "Top percentile performance"],
            cons: ["Premium price point", "Requires maintenance"]
        });
        idCounter++;
    }
}

// Fix images by replacing with a generic unsplash random URL that includes the keyword to ensure they load properly.
products = products.map((p, idx) => ({
    ...p,
    image: `https://source.unsplash.com/800x800/?${p.category.slug || categories.find(c => c.slug === p.category).keywords[0]},obj,${idx}` // Using source unsplash random with seed
}));

const dataContent = `export const categories = ${JSON.stringify(categories.map(({ slug, name, icon }) => ({ slug, name, icon })), null, 4)};\n\n` +
    `export const products = ${JSON.stringify(products, null, 4)};\n\n` +
    `export const featuredProducts = products.filter(p => p.badges && p.badges.includes("Editor's Pick") || p.badges.includes("Trending"));\n` +
    `export const trendingProducts = products.filter(p => !featuredProducts.includes(p)).slice(0, 8);\n`;

fs.writeFileSync('c:/Users/naira/Desktop/The amazon finds/amazon-finds/src/lib/data.js', dataContent);
console.log('Successfully wrote data.js');
