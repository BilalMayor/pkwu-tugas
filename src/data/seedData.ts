import nft1 from "@/assets/nft-1.png";
import nft2 from "@/assets/nft-2.png";
import nft3 from "@/assets/nft-3.png";
import nft4 from "@/assets/nft-4.png";
import nft5 from "@/assets/nft-5.png";
import nft6 from "@/assets/nft-6.png";

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: "designer" | "buyer" | "admin";
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Design {
  id: string;
  userId: string;
  title: string;
  description: string;
  categoryId: string;
  price: number;
  polyCount: number;
  isRigged: boolean;
  isAnimated: boolean;
  thumbnail: string;
  views: number;
  rating: number;
  createdAt: string;
}

export const users: User[] = [
  { id: "u1", name: "Anthoy Gragasz", avatar: nft1, role: "designer" },
  { id: "u2", name: "Martin Lora", avatar: nft2, role: "designer" },
  { id: "u3", name: "Sofia Cardi", avatar: nft3, role: "designer" },
];

export const categories: Category[] = [
  { id: "c1", name: "Characters", description: "3D character models" },
  { id: "c2", name: "Environments", description: "3D environments and scenes" },
  { id: "c3", name: "Props", description: "3D props and accessories" },
];

export const designs: Design[] = [
  {
    id: "d1", userId: "u1", title: "Digital Decade", description: "A stunning 3D character with futuristic aesthetics.",
    categoryId: "c1", price: 3.45, polyCount: 12500, isRigged: true, isAnimated: true,
    thumbnail: nft1, views: 2430, rating: 4.8, createdAt: "2024-01-15",
  },
  {
    id: "d2", userId: "u2", title: "Inner Portrait #3425", description: "Stylish portrait with cyberpunk vibes.",
    categoryId: "c1", price: 15.25, polyCount: 8900, isRigged: true, isAnimated: false,
    thumbnail: nft2, views: 1850, rating: 4.6, createdAt: "2024-02-20",
  },
  {
    id: "d3", userId: "u3", title: "Neon Sakura", description: "Beautiful anime-inspired 3D model.",
    categoryId: "c1", price: 4.15, polyCount: 15200, isRigged: true, isAnimated: true,
    thumbnail: nft3, views: 3200, rating: 4.9, createdAt: "2024-03-10",
  },
  {
    id: "d4", userId: "u1", title: "Mech Guardian", description: "Robotic companion with detailed mechanics.",
    categoryId: "c3", price: 6.27, polyCount: 22000, isRigged: false, isAnimated: true,
    thumbnail: nft4, views: 4100, rating: 4.7, createdAt: "2024-01-28",
  },
  {
    id: "d5", userId: "u2", title: "Mystic Familiar", description: "Magical creature companion model.",
    categoryId: "c1", price: 2.75, polyCount: 6800, isRigged: true, isAnimated: true,
    thumbnail: nft5, views: 5600, rating: 4.5, createdAt: "2024-04-05",
  },
  {
    id: "d6", userId: "u3", title: "Shadow Runner", description: "Dark themed character for action games.",
    categoryId: "c1", price: 40.2, polyCount: 18500, isRigged: true, isAnimated: true,
    thumbnail: nft6, views: 7800, rating: 4.9, createdAt: "2024-02-14",
  },
];

export const getUser = (id: string) => users.find((u) => u.id === id);
