import type { Product } from "../types/product.types";

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    category: "Mobiles",
    sku: "APL-1001",
    price: 129999,
    stock: 35,
    status: "ACTIVE",
    createdAt: "2026-07-23",
  },
  {
    id: 2,
    name: "Samsung S26",
    category: "Mobiles",
    sku: "SMS-1002",
    price: 99999,
    stock: 14,
    status: "ACTIVE",
    createdAt: "2026-07-22",
  },
  {
    id: 3,
    name: "Sony Headphones",
    category: "Accessories",
    sku: "SNY-2010",
    price: 15999,
    stock: 50,
    status: "ACTIVE",
    createdAt: "2026-07-21",
  },
  {
    id: 4,
    name: "Dell XPS 15",
    category: "Laptops",
    sku: "DLL-5500",
    price: 184999,
    stock: 8,
    status: "INACTIVE",
    createdAt: "2026-07-20",
  },
];