import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  private products = [
    { id: 1, name: 'Mobile', price: 800000 },
    { id: 2, name: 'Laptop', price: 500000 },
    { id: 3, name: 'Tablet', price: 300000 },
  ];
  getAllProducts() {
    return this.products;
  }
  getProductById(id: number) {
    return this.products.find((product) => {
      return product.id === id;
    });
  }
}
