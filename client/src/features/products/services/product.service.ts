import { products } from "../mock/products";
import type {
  Product,
  ProductFormData,
} from "../types/product.types";

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

let productList: Product[] = [...products];

export const productService = {
  async getProducts(): Promise<Product[]> {
    await delay(400);
    return [...productList];
  },

  async createProduct(
    data: ProductFormData
  ): Promise<Product> {
    await delay(300);

    const product: Product = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...data,
    };

    productList.unshift(product);

    return product;
  },

  async updateProduct(
    id: number,
    data: ProductFormData
  ): Promise<Product> {
    await delay(300);

    productList = productList.map((p) =>
      p.id === id ? { ...p, ...data } : p
    );

    return productList.find((p) => p.id === id)!;
  },

  async deleteProduct(id: number) {
    await delay(300);

    productList = productList.filter(
      (p) => p.id !== id
    );
  },
};