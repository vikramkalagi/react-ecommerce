import { Product } from '../generated/prisma/client.js';

export class ProductMapper {
  static toResponse(product: Product) {
    return {
      id: product.id,
      sku: product.sku,
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock,
      imageUrl: product.imageUrl,
      status: product.status,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }

  static toResponseList(products: Product[]) {
    return products.map(ProductMapper.toResponse);
  }
}