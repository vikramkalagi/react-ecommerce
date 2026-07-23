export type ProductStatus = "ACTIVE" | "INACTIVE";

export interface Product {
  id: number;
  name: string;
  category: string;
  sku: string;
  price: number;
  stock: number;
  status: ProductStatus;
  createdAt: string;
}

export interface ProductFormData {
  name: string;
  category: string;
  sku: string;
  price: number;
  stock: number;
  status: ProductStatus;
}