import { ICartItem } from "../interface/CartItem";
import { IProduct } from "../interface/Product";

export class Cart {
  private items: ICartItem[] = [];

  addItem(product: IProduct, quantity: number): void {
    const productExists = this.items.some(
      (item) => item.product.id === product.id
    );

    if (productExists) {
      this.items = this.items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      this.items.push({ product, quantity });
    }
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getFinalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  getItems(): ICartItem[] {
    return this.items;
  }
}