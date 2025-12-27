import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { CartItemComponent } from '../cart-item/cart-item.component';
import Swal from 'sweetalert2';
import { CartItem } from 'src/app/core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule,CartItemComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {
  constructor(
    public cartService: CartService,
    private router: Router
  ) {}

  trackByProductId(index: number, item: CartItem): number {
    return item.product.id;
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }

  removeItem(item: CartItem): void {
    Swal.fire({
      title: 'Remove Item?',
      text: `Remove "${item.product.title}" from your cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#B88E2F',
      cancelButtonColor: '#666666',
      confirmButtonText: 'Yes, remove it',
      cancelButtonText: 'Cancel',
      customClass: {
        popup: 'swal-popup-custom',
        confirmButton: 'swal-confirm-button',
        cancelButton: 'swal-cancel-button'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.removeFromCart(item.product.id);
        
        Swal.fire({
          icon: 'success',
          title: 'Removed!',
          text: 'Item has been removed from your cart.',
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 2000,
          background: '#B88E2F',
          color: '#ffffff',
          iconColor: '#ffffff',
          timerProgressBar: true
        });
      }
    }).then(() => {
    this.cartService.clearCart();
  });
  }

  checkout(): void {
    if (this.cartService.items().length === 0) {
      Swal.fire({
        icon: 'info',
        title: 'Cart is Empty',
        text: 'Please add some items to your cart first.',
        confirmButtonColor: '#B88E2F'
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'Checkout',
      html: `
        <div style="text-align: center;">
          <p style="font-size: 1.1rem; margin: 10px 0;">Total Items: ${this.cartService.count()}</p>
          <p style="font-size: 1.3rem; font-weight: bold; color: #B88E2F; margin: 10px 0;">
            Total: Rs. ${(this.cartService.subtotal() * 15000).toLocaleString()}
          </p>
          <p style="color: #666; font-size: 0.9rem; margin-top: 15px;">
            Checkout With Final Products.
          </p>
        </div>
      `,
      confirmButtonText: 'OK',
      confirmButtonColor: '#B88E2F'
    });
  }
   updateQuantity(quantity: number,item:any): void {
    this.cartService.updateQuantity(item.product.id, quantity);
  }
}
