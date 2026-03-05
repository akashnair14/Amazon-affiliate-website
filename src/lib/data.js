export const categories = [
    { id: "mobiles", name: "Mobiles", slug: "mobiles", description: "Latest smartphones & accessories.", icon: "Smartphone" },
    { id: "electronics", name: "Electronics", slug: "electronics", description: "Laptops, audio & tech gear.", icon: "Monitor" },
    { id: "appliances", name: "Appliances", slug: "appliances", description: "TVs, fridges & large appliances.", icon: "Tv" },
    { id: "fashion", name: "Fashion", slug: "fashion", description: "Clothing, shoes & style.", icon: "Shirt" },
    { id: "home-kitchen", name: "Home & Kitchen", slug: "home-kitchen", description: "Home decor & kitchenware.", icon: "Home" },
    { id: "beauty-health", name: "Beauty & Health", slug: "beauty-health", description: "Skincare, grooming & wellness.", icon: "Sparkles" },
    { id: "sports-fitness", name: "Sports & Fitness", slug: "sports-fitness", description: "Gym gear & outdoor sports.", icon: "Dumbbell" },
    { id: "toys-baby", name: "Toys & Baby", slug: "toys-baby", description: "Kids' toys & baby essentials.", icon: "Baby" },
    { id: "auto", name: "Car & Motorbike", slug: "auto", description: "Vehicle parts & accessories.", icon: "Car" },
    { id: "books", name: "Books", slug: "books", description: "Novels, textbooks & more.", icon: "Book" },
    { id: "furniture", name: "Furniture", slug: "furniture", description: "Beds, sofas & office desks.", icon: "Layout" },
    { id: "grocery", name: "Grocery", slug: "grocery", description: "Daily essentials & pantry.", icon: "ShoppingCart" }
];

export const products = [
    // --- TECH ---
    {
        id: "apple-iphone-15",
        title: "Apple iPhone 15 (256 GB) - Black",
        description: "Experience the next evolution with Dynamic Island, an innovative design featuring color-infused glass, and a powerhouse 48MP camera system powered by the A16 Bionic chip.",
        price: 89900.00,
        rating: 4.8,
        reviews: 24150,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg",
        badges: ["Top Rated", "Best Seller"],
        features: [
            "Dynamic Island Alerts",
            "48MP Main Camera",
            "2X Optical Telephoto",
            "A16 Bionic Chip",
            "Ceramic Shield Front",
            "USB-C Connectivity"
        ],
        pros: [
            "Dynamic Island is highly functional",
            "Standout 48MP photo detail",
            "All-day battery efficiency",
            "Tough Ceramic Shield design"
        ],
        cons: [
            "Currently out of stock on some logs",
            "Base refresh rate is 60Hz"
        ],
        colors: [
            { name: "Black", hex: "#1f2020", image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg" },
            { name: "Blue", hex: "#a1b1c2", image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg" },
            { name: "Pink", hex: "#ffd7dd", image: "https://m.media-amazon.com/images/I/71v2jVh6nIL._SX679_.jpg" }
        ],
        configurations: [
            { name: "128 GB" },
            { name: "256 GB" },
            { name: "512 GB" }
        ],
        variants: [
            { color: "Black", config: "128 GB", affiliateLink: "https://www.amazon.in/dp/B0CHX2WQLX" },
            { color: "Black", config: "256 GB", affiliateLink: "https://www.amazon.in/dp/B0CHX6BLNW" },
            { color: "Blue", config: "128 GB", affiliateLink: "https://www.amazon.in/dp/B0CHX31R5P" },
            { color: "Pink", config: "128 GB", affiliateLink: "https://www.amazon.in/dp/B0CHX31L56" }
        ],
        affiliateLink: "https://www.amazon.in/dp/B0CHX6BLNW?th=1&linkCode=ll2&tag=akashnair-21&linkId=8af91ac65553fedf69f0d4d3955f1b3c&ref_=as_li_ss_tl",
        specs: {
            brand: "Apple",
            os: "iOS",
            capacity: "256 GB",
            screen: "6.1 Inches",
            resolution: "2556x1179"
        }
    },
    {
        id: "apple-ipad-10",
        title: "Apple 2022 iPad (10.9-inch) Wi-Fi, 64GB",
        description: "Strikingly thin. All-screen design. 10.9-inch Liquid Retina display. A14 Bionic chip delivers power and performance for any activity.",
        price: 34900.00,
        rating: 4.7,
        reviews: 18450,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/61uA2UVnYWL._SX679_.jpg",
        badges: ["Top Rated"],
        features: ["10.9-inch Display", "A14 Bionic Chip", "12MP Front Camera", "Type-C Charging"],
        pros: ["Vibrant screen", "Fast ecosystem integration", "Landscape front camera"],
        cons: ["No Apple Pencil 2 support", "Base 64GB storage is low"],
        affiliateLink: "https://www.amazon.in/dp/B0BJMCGV5R?tag=primepicks0a-21"
    },
    {
        id: "apple-watch-se",
        title: "Apple Watch SE (2nd Gen)",
        description: "Essential features to help you stay connected, active, healthy, and safe. Perfect for kids and older adults with Family Setup.",
        price: 24900.00,
        rating: 4.6,
        reviews: 12100,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/71XMTLWZJ0L._SX679_.jpg",
        badges: [],
        features: ["Retina Display", "Heart Rate Monitor", "Crash Detection", "Sleep Tracking"],
        pros: ["Affordable entry to Apple Watch", "Fast S8 processor", "Great fitness metrics"],
        cons: ["Thicker bezels", "No Always-on Display"],
        affiliateLink: "https://www.amazon.in/dp/B0CHX6QG73?tag=primepicks0a-21"
    },

    // --- AUDIO ---
    {
        id: "sony-wh1000xm5",
        title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
        description: "The WH-1000XM5 headphones rewrite the rules for distraction-free listening. Two processors control 8 microphones for unprecedented noise cancellation.",
        price: 29990.00,
        rating: 4.6,
        reviews: 14502,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/61V1o1uV59L._SX679_.jpg",
        badges: ["Editor's Pick"],
        features: ["Industry Leading ANC", "30-Hour Battery Life", "Speak-to-Chat Technology", "Multipoint Connection"],
        pros: ["Best-in-class noise isolation", "Extremely comfortable for long flights", "Superb microphone capability"],
        cons: ["Does not fold up completely", "Expensive compared to XM4"],
        affiliateLink: "https://www.amazon.in/dp/B09Y233PDQ?tag=primepicks0a-21"
    },
    {
        id: "marshall-acton-ii",
        title: "Marshall Acton II Wireless Bluetooth Classic Speaker",
        description: "Acton II may be compact, but its sound is nothing short of large. It delivers a well balanced, powerful audio experience, yet can fit in the tiniest of spaces.",
        price: 26999.00,
        rating: 4.6,
        reviews: 8104,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/61lB9c8yZHL._SX679_.jpg",
        badges: [],
        features: ["Bluetooth 5.0", "Analog Control Knobs", "Wooden Cabinet Design", "Multi-Host Functionality"],
        pros: ["Incredible vintage aesthetic", "Deep physical bass knob", "Fills medium rooms effortlessly"],
        cons: ["No internal battery (must be plugged in)", "High premium brand tax"],
        affiliateLink: "https://www.amazon.in/dp/B07H8TG7T3?tag=primepicks0a-21"
    },
    {
        id: "airpods-pro-2",
        title: "Apple AirPods Pro (2nd Generation)",
        description: "AirPods Pro have been re-engineered for even richer audio. Next-level Active Noise Cancellation and Adaptive Transparency.",
        price: 24900.00,
        rating: 4.8,
        reviews: 32000,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/61SUj2aKoEL._SX679_.jpg",
        badges: ["Top Rated", "Best Seller"],
        features: ["H2 Chip", "Adaptive Transparency", "Personalized Spatial Audio", "USB-C MagSafe"],
        pros: ["Unbeatable transparency mode", "Seamless ecosystem switching", "Compact pocketable case"],
        cons: ["Not great for Android users", "Battery decays after years"],
        affiliateLink: "https://www.amazon.in/dp/B0CHWTXW75?tag=primepicks0a-21"
    },

    // --- WORKSPACE ---
    {
        id: "macbook-air-m1",
        title: "Apple MacBook Air Laptop M1 chip",
        description: "Apple's thinnest, lightest notebook, completely transformed by the Apple M1 chip. CPU speeds up to 3.5x faster. GPU speeds up to 5x faster.",
        price: 75990.00,
        rating: 4.9,
        reviews: 42310,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/71jG+e7roXL._AC_SL1500_.jpg",
        badges: ["Best Seller"],
        features: ["Apple M1 Chip", "13.3-inch Retina Display", "8GB RAM", "256GB SSD", "Backlit Keyboard"],
        pros: ["Unmatched battery life", "Silent fanless design", "Incredible performance-to-price ratio"],
        cons: ["Limited ports layout", "Dated 720p webcam"],
        affiliateLink: "https://www.amazon.in/dp/B08N5W4NNB?tag=primepicks0a-21"
    },
    {
        id: "logitech-mx-master",
        title: "Logitech MX Master 3S Wireless Mouse",
        description: "Feel every moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor.",
        price: 9490.00,
        rating: 4.7,
        reviews: 8900,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/61hmgEaINeL._SX679_.jpg",
        badges: ["Editor's Pick"],
        features: ["MagSpeed Scrolling", "8K DPI Tracking", "Quiet Clicks", "USB-C Quick Charge"],
        pros: ["Ergonomic masterclass", "Infinite scroll wheel", "Cross-computer control"],
        cons: ["Heavy", "Expensive for a mouse"],
        affiliateLink: "https://www.amazon.in/dp/B0BQ2R1W8N?tag=primepicks0a-21"
    },
    {
        id: "dell-ultrasharp-27",
        title: "Dell UltraSharp 27 4K USB-C Hub Monitor",
        description: "Experience true color reproduction on this brilliant 27-inch 4K monitor featuring a wide color coverage and USB-C connectivity.",
        price: 49990.00,
        rating: 4.5,
        reviews: 2100,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/81xUe5-wItL._SX679_.jpg",
        badges: [],
        features: ["4K Resolution", "IPS Black Technology", "USB-C Hub (90W PD)", "Adjustable Stand"],
        pros: ["Incredible text clarity", "Single cable solution for laptops", "Deep IPS Black contrast"],
        cons: ["60Hz refresh rate only", "No built-in speakers"],
        affiliateLink: "https://www.amazon.in/dp/B0B5NCMWYX?tag=primepicks0a-21"
    },

    // --- HOME ---
    {
        id: "echo-dot-4th",
        title: "Echo Dot (4th Gen) | Smart speaker with Alexa",
        description: "Deliver crisp vocals and balanced bass for full sound. Voice control your entertainment - Stream songs from Amazon Prime Music, Spotify.",
        price: 3999.00,
        rating: 4.4,
        reviews: 84021,
        category: "home-kitchen",
        image: "https://m.media-amazon.com/images/I/61EXU8BuGZL._SX679_.jpg",
        badges: ["Best Seller"],
        features: ["Alexa Integration", "Smart Home Control", "Spherical Design", "Mic-Off Privacy Button"],
        pros: ["Affordable smart home hub", "Compact and unobtrusive", "Loud, clear audio"],
        cons: ["Requires constant power supply", "Bass heavily distorts at 100% volume"],
        affiliateLink: "https://www.amazon.in/dp/B09B8W5FW7?tag=primepicks0a-21"
    },
    {
        id: "philips-hue-bulb",
        title: "Philips Hue 9W B22 Smart Bulb",
        description: "Bring smart light to your home with the Philips Hue bulb. Connect to the Hue Bridge to unlock the full suite of smart lighting features.",
        price: 2499.00,
        rating: 4.5,
        reviews: 12401,
        category: "home-kitchen",
        image: "https://m.media-amazon.com/images/I/51A1iV6t6rL._SX679_.jpg",
        badges: [],
        features: ["16 Million Colors", "Voice Control via Alexa", "Bluetooth App Control", "Routine Scheduling"],
        pros: ["Very high color accuracy", "Instantly connects to hub", "Highly reliable ecosystem"],
        cons: ["Expensive for a single bulb", "Requires separate Hue Bridge for full features"],
        affiliateLink: "https://www.amazon.in/dp/B08V5Q6KV1?tag=primepicks0a-21"
    },
    {
        id: "dyson-v15",
        title: "Dyson V15 Detect Cord-Free Vacuum Cleaner",
        description: "Dyson's most powerful, intelligent cordless vacuum. Laser reveals microscopic dust. Intelligently optimizes suction and run time.",
        price: 74900.00,
        rating: 4.8,
        reviews: 3200,
        category: "home-kitchen",
        image: "https://m.media-amazon.com/images/I/61yZ+O27OML._SX679_.jpg",
        badges: ["Editor's Pick"],
        features: ["Laser Dust Detection", "Piezo Sensor", "60 min battery", "Hyperdymium Motor"],
        pros: ["Unrivaled suction power", "Laser head is game-changing", "LCD shows dust volume"],
        cons: ["Very expensive", "Must hold trigger explicitly"],
        affiliateLink: "https://www.amazon.in/dp/B0CDPNCJ47?tag=primepicks0a-21"
    },

    // --- KITCHEN ---
    {
        id: "ninja-air-fryer",
        title: "Ninja Air Fryer AF101, 4 Qt, 1550W",
        description: "Now you can enjoy guilt-free food. Air fry with up to 75% less fat than traditional frying methods.",
        price: 9999.00,
        rating: 4.7,
        reviews: 58123,
        category: "home-kitchen",
        image: "https://m.media-amazon.com/images/I/71XmPht+wEL._SX679_.jpg",
        badges: ["Top Rated"],
        features: ["4 Quart Capacity", "Ceramic Coated Basket", "Wide Temperature Range", "Dishwasher Safe Parts"],
        pros: ["Crisps food rapidly and evenly", "Very easy to clean", "Compact footprint on counter"],
        cons: ["Small capacity for full families", "Initial plastic smell during first burnoff"],
        affiliateLink: "https://www.amazon.in/dp/B07FDJMC9Q?tag=primepicks0a-21"
    },
    {
        id: "instant-pot",
        title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
        description: "The best-selling multi-cooker that combines 7 kitchen appliances in 1. Cooks up to 70% faster to support your busy lifestyle.",
        price: 7999.00,
        rating: 4.8,
        reviews: 142000,
        category: "home-kitchen",
        image: "https://m.media-amazon.com/images/I/71WtwEvYGML._SX679_.jpg",
        badges: ["Best Seller"],
        features: ["7-in-1 Functionality", "13 Smart Programs", "Stainless Steel Pot", "Advanced Safety"],
        pros: ["Drastically cuts cooking times", "Functions as slow cooker", "Set-and-forget automation"],
        cons: ["Large learning curve", "Bulky to store"],
        affiliateLink: "https://www.amazon.in/dp/B01H7B91RO?tag=primepicks0a-21"
    },
    {
        id: "nutribullet-pro",
        title: "Nutribullet Pro High-Speed Blender",
        description: "With 900 watts of power, the Nutribullet Pro is faster and stronger than the original, but just as simple to use.",
        price: 5999.00,
        rating: 4.6,
        reviews: 24000,
        category: "home-kitchen",
        image: "https://m.media-amazon.com/images/I/71I3uXlXzIL._SX679_.jpg",
        badges: [],
        features: ["900W Output", "Extractor Blades", "2 To-go Cups", "BPA Free"],
        pros: ["Pulverizes tough ingredients", "Easy cleanup", "Small counter profile"],
        cons: ["Extremely loud", "Rubber gaskets wear out"],
        affiliateLink: "https://www.amazon.in/dp/B01MXDEXQG?tag=primepicks0a-21"
    },

    // --- FITNESS ---
    {
        id: "bowflex-dumbbells",
        title: "Bowflex SelectTech 552 Adjustable Dumbbells",
        description: "Adjusts from 5 to 52.5 lbs in 2.5 lb increments. Lets you rapidly switch from one exercise to the next. Combines 15 sets of weights into one.",
        price: 34999.00,
        rating: 4.8,
        reviews: 18400,
        category: "sports-fitness",
        image: "https://m.media-amazon.com/images/I/71+pOdQ7iIL._SX679_.jpg",
        badges: ["Best Seller", "Editor's Pick"],
        features: ["15 Weights in One", "Space Efficient Design", "Durable Molding", "Quiet Lift-Off"],
        pros: ["Replaces entire dumbbell rack", "Extremely smooth adjustment dial", "Perfect for home gyms"],
        cons: ["Somewhat bulky at lower weights", "Cannot be dropped heavily"],
        affiliateLink: "https://www.amazon.in/dp/B001ARYU58?tag=primepicks0a-21"
    },
    {
        id: "yoga-mat-liforme",
        title: "Liforme Original Yoga Mat",
        description: "The ultimate grip for your Yoga practice. Features the unique AlignForMe system to guide your poses flawlessly.",
        price: 13999.00,
        rating: 4.8,
        reviews: 4200,
        category: "sports-fitness",
        image: "https://m.media-amazon.com/images/I/81xUe5-wItL._SX679_.jpg", // generic
        badges: [],
        features: ["AlignForMe Grid", "Planet-Friendly Materials", "Supreme Grip", "Longer & Wider"],
        pros: ["Best grip on the market, even when wet", "Alignment lines are highly useful", "Dense cushioning"],
        cons: ["Very expensive", "Shows sweat marks quickly"],
        affiliateLink: "https://www.amazon.in/dp/B00K6OQQQU?tag=primepicks0a-21"
    },
    {
        id: "garmin-forerunner",
        title: "Garmin Forerunner 255 GPS Running Smartwatch",
        description: "Add a rhythm to your step. Get the training and recovery insights you need to notch your best time yet.",
        price: 36990.00,
        rating: 4.7,
        reviews: 1250,
        category: "sports-fitness",
        image: "https://m.media-amazon.com/images/I/51H-Oovb9aL._SX679_.jpg",
        badges: ["Top Rated"],
        features: ["Morning Report", "HRV Status", "Multiband GPS", "14-Day Battery"],
        pros: ["Exceptional running metrics", "Incredibly accurate GPS", "Lightweight on the wrist"],
        cons: ["Display is transreflective, not OLED", "Complex menu system"],
        affiliateLink: "https://www.amazon.in/dp/B0B1J8S1DF?tag=primepicks0a-21"
    },

    // --- LIFESTYLE ---
    {
        id: "kindle-paperwhite",
        title: "All-new Kindle Paperwhite",
        description: "Now with a 6.8” display and thinner borders, adjustable warm light, up to 10 weeks of battery life.",
        price: 13999.00,
        rating: 4.8,
        reviews: 62100,
        category: "fashion",
        image: "https://m.media-amazon.com/images/I/81+GIkwqLIL._SX679_.jpg",
        badges: ["Best Seller"],
        features: ["6.8-inch glare-free screen", "Waterproof", "Adjustable warm light", "USB-C port"],
        pros: ["Incredible crisp text indoors and outdoors", "Weeks of battery life", "Perfect bedside reading companion"],
        cons: ["Amazon ecosystem lock-in", "Power adapter not included"],
        affiliateLink: "https://www.amazon.in/dp/B09TMN58KL?tag=primepicks0a-21"
    },
    {
        id: "peak-design-everyday",
        title: "Peak Design Everyday Backpack V2 20L",
        description: "An iconic, award-winning pack for everyday and photo carry. Built around access, organization, expansion, and protection.",
        price: 24900.00,
        rating: 4.7,
        reviews: 3100,
        category: "fashion",
        image: "https://m.media-amazon.com/images/I/71u96M-3yGL._SX679_.jpg",
        badges: ["Editor's Pick"],
        features: ["MagLatch Hardware", "FlexFold Dividers", "Weatherproof Shell", "Side Access Zips"],
        pros: ["Unbeatable modular interior", "Extremely durable materials", "Looks premium and professional"],
        cons: ["Heavy when completely empty", "Shoulder straps are thin"],
        affiliateLink: "https://www.amazon.in/dp/B07ZG32M2N?tag=primepicks0a-21"
    },
    {
        id: "casio-gshock",
        title: "Casio G-Shock GA-2100 'CasiOak'",
        description: "An octagonal take on the classic G-Shock. Combining resin with carbon fiber for extreme durability in a thin profile.",
        price: 8995.00,
        rating: 4.8,
        reviews: 14500,
        category: "fashion",
        image: "https://m.media-amazon.com/images/I/51A1iV6t6rL._SX679_.jpg",
        badges: [],
        features: ["Carbon Core Guard", "200M Water Resistance", "Dual LED Light", "Analog-Digital"],
        pros: ["Thinnest G-Shock case available", "Beautiful stealth aesthetic", "Indestructible construction"],
        cons: ["Digital display is hard to read", "No solar charging"],
        affiliateLink: "https://www.amazon.in/dp/B07VW5M2R2?tag=primepicks0a-21"
    },

    // --- OUTDOOR ---
    {
        id: "yeti-rambler",
        title: "YETI Rambler 46 oz Bottle",
        description: "Built for the wild, the Rambler 46 oz Bottle keeps drinks ice cold or piping hot for hours.",
        price: 5499.00,
        rating: 4.7,
        reviews: 12054,
        category: "sports-fitness",
        image: "https://m.media-amazon.com/images/I/61oZ9rV6XlL._SX679_.jpg",
        badges: ["Best Seller"],
        features: ["18/8 Stainless Steel", "Double-Wall Vacuum Insulation", "No Sweat Design", "Dishwasher Safe"],
        pros: ["Nearly indestructible", "Thermal retention is peerless", "Chug cap is highly practical"],
        cons: ["Heavy when fully loaded", "Premium cost for a water bottle"],
        affiliateLink: "https://www.amazon.in/dp/B0BBSM4NYJ?tag=primepicks0a-21"
    },
    {
        id: "victorinox-huntsman",
        title: "Victorinox Swiss Army Huntsman Pocket Knife",
        description: "Perfect for climbing, hiking and camping. Contains 15 functions including scissors, wood saw, and screwdrivers.",
        price: 3499.00,
        rating: 4.9,
        reviews: 21000,
        category: "outdoor",
        image: "https://m.media-amazon.com/images/I/71XmPht+wEL._SX679_.jpg",
        badges: ["Top Rated"],
        features: ["15 Functions", "Swiss Made", "Cellidor Scales", "Includes Wood Saw"],
        pros: ["Incredibly versatile toolset", "Fits easily in any pocket", "Lifetime guarantee against defects"],
        cons: ["Does not have a locking blade", "Scales can scratch easily"],
        affiliateLink: "https://www.amazon.in/dp/B0001P151W?tag=primepicks0a-21"
    },
    {
        id: "petzl-actik-core",
        title: "Petzl Actik Core Headlamp",
        description: "Rechargeable, compact multi-beam headlamp with red lighting, designed for outdoor activities. 450 lumens.",
        price: 6499.00,
        rating: 4.7,
        reviews: 4800,
        category: "outdoor",
        image: "https://m.media-amazon.com/images/I/71u96M-3yGL._SX679_.jpg",
        badges: [],
        features: ["450 Lumens", "Hybrid Concept", "Reflective Headband", "Red LED Light"],
        pros: ["Extremely bright", "Can use battery pack or AAA batteries", "Comfortable strap"],
        cons: ["Buttons can be pressed accidentally in a bag", "Case not included"],
        affiliateLink: "https://www.amazon.in/dp/B07R4WSF61?tag=primepicks0a-21"
    }
];

export const featuredProducts = products.filter(p => p.badges.includes("Editor's Pick"));
export const trendingProducts = products.filter(p => p.badges.includes("Best Seller"));
