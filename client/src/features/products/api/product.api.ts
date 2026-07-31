import { productService } from "./product.service";

export const productApi = {
  getProducts: productService.getProducts,

  createProduct: productService.createProduct,

  updateProduct: productService.updateProduct,

  deleteProduct: productService.deleteProduct,
};