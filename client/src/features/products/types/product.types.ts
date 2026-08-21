export type ProductStatus = "ACTIVE" | "INACTIVE" | "ALL";

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  status: ProductStatus;
  createdAt: string;
}

export interface ProductFormData {
  name: string;
  sku: string;
  price: number;
  stock: number;
  status: ProductStatus;
}