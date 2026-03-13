import { Product } from "./Product";
import type { CartItem } from "./CartItem";

export class Cart {
  public items: CartItem[] = [];

  addItem(product: Product): void {
    const existingItem = this.items.find(
      (item) => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        product,
        quantity: 1
      });
    }

    this.items = [...this.items];
  }

  removeOne(productId: number): void {
    const existingItem = this.items.find(
      (item) => item.product.id === productId
    );

    if (!existingItem) return;

    if (existingItem.quantity > 1) {
      existingItem.quantity -= 1;
    } else {
      this.removeItem(productId);
      return;
    }

    this.items = [...this.items];
  }

  removeItem(productId: number): void {
    this.items = this.items.filter(
      (item) => item.product.id !== productId
    );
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
}