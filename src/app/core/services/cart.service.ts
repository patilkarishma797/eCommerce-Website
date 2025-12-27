import { Injectable , signal, computed} from '@angular/core';
import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';
import { StorageUtil } from '../utils/storage';
@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartKey = 'shopping_cart';
  
  items = signal<CartItem[]>(this.loadCart());
  
  count = computed(() => 
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );
  
  subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  );

  private loadCart(): CartItem[] {
    return StorageUtil.getItem<CartItem[]>(this.cartKey) || [];
  }

  private saveCart(): void {
    StorageUtil.setItem(this.cartKey, this.items());
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.items();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      this.updateQuantity(product.id, existingItem.quantity + quantity);
    } else {
      this.items.set([...currentItems, { product, quantity }]);
      this.saveCart();
    }
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const updatedItems = this.items().map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.items.set(updatedItems);
    this.saveCart();
  }

  removeFromCart(productId: number): void {
    const filteredItems = this.items().filter(item => item.product.id !== productId);
    this.items.set(filteredItems);
    this.saveCart();
  }

  clearCart(): void {
    this.items.set([]);
    this.saveCart();
  }
}
