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
  },
  {
    id: "cloud-knit",
    name: "Cloud Knit",
    tagline: "Ultra-light sneakers for all-day comfort.",
    price: 118,
    category: "Sneakers",
    emoji: "👟",
    accent: "#43c7a5",
    description: "A flexible everyday sneaker with responsive cushioning and a seamless recycled knit upper.",
    specs: ["Recycled knit", "Cloud foam", "Eco rubber sole", "Machine washable"],
  },
  {
    id: "studio-sound",
    name: "Studio Sound",
    tagline: "Immersive wireless headphones for focused listening.",
    price: 149,
    category: "Audio",
    emoji: "🎧",
    accent: "#f28a67",
    description: "Over-ear headphones with adaptive noise cancellation and a comfortable all-day fit.",
    specs: ["Adaptive ANC", "40h battery", "Spatial audio", "Fold-flat design"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A smarter watch that keeps up with every day.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#4ea9ef",
    description: "A polished fitness watch with heart-rate tracking, GPS, and detailed health insights.",
    specs: ["Built-in GPS", "7-day battery", "Heart-rate monitor", "5 ATM water resistance"],
  },
  {
    id: "fit-track",
    name: "Fit Track",
    tagline: "A slim fitness band made for daily movement.",
    price: 79,
    category: "Wearables",
    emoji: "⌚",
    accent: "#e5b84b",
    description: "A lightweight activity band that tracks workouts, sleep, and everyday wellness.",
    specs: ["Sleep tracking", "14-day battery", "Stress monitor", "Swipe display"],
  },
  {
    id: "mini-speaker",
    name: "Mini Speaker",
    tagline: "Room-filling sound in a pocket-sized speaker.",
    price: 69,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff6e91",
    description: "A durable portable speaker with rich sound, stereo pairing, and easy Bluetooth setup.",
    specs: ["360-degree sound", "12h battery", "Bluetooth 5.3", "IP67 waterproof"],
  },
  {
    id: "pocket-charger",
    name: "Pocket Charger",
    tagline: "Fast, dependable power wherever you go.",
    price: 59,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#7d8cf7",
    description: "A compact power bank with fast wired and wireless charging for your essential devices.",
    specs: ["10,000mAh", "30W USB-C", "Qi wireless", "Digital battery display"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
