const fs = require('fs');

const categories = [
    { id: "mobiles", name: "Mobiles", slug: "mobiles", description: "Latest smartphones & accessories.", icon: "Smartphone", keywords: ["smartphone", "iphone", "android", "mobile"] },
    { id: "electronics", name: "Electronics", slug: "electronics", description: "Laptops, audio & tech gear.", icon: "Monitor", keywords: ["laptop", "monitor", "headphone", "audio"] },
    { id: "appliances", name: "Appliances", slug: "appliances", description: "TVs, fridges & large appliances.", icon: "Tv", keywords: ["television", "appliance", "fridge", "ac"] },
    { id: "fashion", name: "Fashion", slug: "fashion", description: "Clothing, shoes & style.", icon: "Shirt", keywords: ["clothing", "shoes", "style", "accessories"] },
    { id: "home-kitchen", name: "Home & Kitchen", slug: "home-kitchen", description: "Home decor & kitchenware.", icon: "Home", keywords: ["interior", "kitchen", "decor", "cooking"] },
    { id: "beauty-health", name: "Beauty & Health", slug: "beauty-health", description: "Skincare, grooming & wellness.", icon: "Sparkles", keywords: ["skincare", "grooming", "wellness", "beauty"] },
    { id: "sports-fitness", name: "Sports & Fitness", slug: "sports-fitness", description: "Gym gear & outdoor sports.", icon: "Dumbbell", keywords: ["workout", "fitness", "gym", "outdoor"] },
    { id: "toys-baby", name: "Toys & Baby", slug: "toys-baby", description: "Kids' toys & baby essentials.", icon: "Baby", keywords: ["toys", "kids", "baby", "infant"] },
    { id: "auto", name: "Car & Motorbike", slug: "auto", description: "Vehicle parts & accessories.", icon: "Car", keywords: ["auto", "car", "bike", "parts"] },
    { id: "books", name: "Books", slug: "books", description: "Novels, textbooks & more.", icon: "Book", keywords: ["novel", "book", "reading", "paperback"] },
    { id: "furniture", name: "Furniture", slug: "furniture", description: "Beds, sofas & office desks.", icon: "Layout", keywords: ["bed", "sofa", "chair", "table"] },
    { id: "grocery", name: "Grocery", slug: "grocery", description: "Daily essentials & pantry.", icon: "ShoppingCart", keywords: ["grocery", "pantry", "food", "snacks"] }
];

const brands = ["Sony", "Apple", "Bose", "Anker", "Logitech", "Ninja", "YETI", "Garmin", "Samsung", "Dyson", "VOGUE", "Cybex"];
const priceTiers = [2999.00, 4999.00, 8999.00, 12999.00, 24900.00, 39900.00, 59900.00, 89900.00];

let products = [];
let idCounter = 1;

for (const cat of categories) {
    // Generate 12 products per category (144 total)
    for (let i = 1; i <= 12; i++) {
        const keyword = cat.keywords[i % cat.keywords.length];
        const brand = brands[(i + parseInt(cat.slug, 36)) % brands.length];
        const price = priceTiers[(i + idCounter) % priceTiers.length] + ((i * 300) % 1000);
        const rating = 4.2 + (i % 8) / 10;

        let badges = [];
        if (i === 1) badges.push("Editor's Pick");
        if (i === 2) badges.push("Best Seller");
        if (i % 5 === 0) badges.push("Top Rated");

        products.push({
            id: `prd_${idCounter.toString().padStart(3, '0')}`,
            title: `${brand} Elite ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Gen-V`,
            price: price,
            rating: rating,
            reviews: (i * 2432 + idCounter * 87) % 50000 + 100,
            description: `A masterclass in industrial utility. This ${keyword} item from ${brand} exceeds contemporary standards providing unmatched durability and aesthetic supremacy. Perfect for high-performance ${cat.name.toLowerCase()} environments.`,
            image: `https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg`, // Base image to be replaced by actuals later
            category: cat.slug,
            affiliateLink: `https://www.amazon.` + (i % 2 === 0 ? "in" : "com") + `/dp/B0CHX6BLNW`,
            badges: badges,
            features: [
                "Industrial-grade materials",
                "Advanced performance metrics",
                "Minimalist architectural form",
                "Smart connectivity features"
            ],
            pros: ["Aesthetically superior", "Highly durable", "Top percentile performance"],
            cons: ["Premium price point", "Requires periodic maintenance"],
            specs: {
                brand: brand,
                series: "Elite V",
                material: "Composite",
                warranty: "1 Year"
            }
        });
        idCounter++;
    }
}

const dataContent = `export const categories = ${JSON.stringify(categories, null, 4)};\n\n` +
    `export const products = ${JSON.stringify(products, null, 4)};\n`;

fs.writeFileSync('c:/Users/naira/Desktop/The amazon finds/amazon-finds/src/lib/data.js', dataContent);
console.log('Successfully synchronized and updated data.js with 144 secure product entries.');
