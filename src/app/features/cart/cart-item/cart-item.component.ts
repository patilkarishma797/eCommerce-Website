import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../../core/models/cart.model';
import { CartService } from '../../../core/services/cart.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-cart-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.scss']
})
export class CartItemComponent {
 @Input() item!: CartItem;

  constructor(public cartService: CartService,private router: Router) {}

  updateQuantity(quantity: number): void {
    this.cartService.updateQuantity(this.item.product.id, quantity);
  }

  remove(): void {
    this.cartService.removeFromCart(this.item.product.id);
  }
  continueShopping(): void {
    this.router.navigate(['/products']);
  }

}
