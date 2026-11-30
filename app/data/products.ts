export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image : string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description: "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
    image: "/products/wave-runner.jpg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description: "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
    image: "/products/pulse-buds.jpg",
  },
  {
    id: "tempo-watch",
    name: "Tempo Watch",
    tagline: "A fitness watch that keeps up with you.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ff7a59",
    description: "Tracks heart rate, sleep, and workouts with a week-long battery.",
    specs: ["Heart-rate sensor", "GPS", "7-day battery", "Water resistant"],
    image: "/products/tempo-watch.webp",
  },
  {
    id: "spark-lamp",
    name: "Spark Lamp",
    tagline: "A tiny desk lamp with big brightness.",
    price: 39,
    category: "Gadgets",
    emoji: "💡",
    accent: "#f2b630",
    description: "A rechargeable desk lamp with three brightness levels.",
    specs: ["3 brightness modes", "USB-C charging", "10h battery", "Foldable"],
    image: "/products/spark-lamp.jpg",
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy sneakers for rough paths.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#3fb68b",
    description: "A rugged trail shoe with a deep-lug outsole and a water-resistant upper.",
    specs: ["Deep-lug outsole", "Water resistant", "340g per shoe", "Rock plate"],
   image: "/products/trail-blazer.jpg",
  },
  {
    id: "bass-boom",
    name: "Bass Boom",
    tagline: "A pocket speaker that fills the room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#e05a8a",
    description: "A portable Bluetooth speaker with punchy sound and 12 hours of playtime.",
    specs: ["Bluetooth 5.3", "12h playtime", "IP67 waterproof", "Built-in mic"],
    image: "/products/bass-boom.jpg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}