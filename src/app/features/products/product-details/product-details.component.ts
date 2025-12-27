import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FakestoreApiService } from '../../../core/api/fakestore-api.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent implements OnInit {
product = signal<Product | null>(null);
  quantity = signal<number>(1);
  loading = signal<boolean>(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: FakestoreApiService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(+id);
    }
  }

  loadProduct(id: number): void {
    this.loading.set(true);
    this.api.getProductById(id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading product:', err);
        this.loading.set(false);
        this.router.navigate(['/products']);
      }
    });
  }

  incrementQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decrementQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart(): void {
    const prod = this.product();
    if (prod) {
      this.cartService.addToCart(prod, this.quantity());
      Swal.fire({
        icon: 'success',
        title: 'Added to Cart!',
        html: `
          <div style="text-align: center;">
            <p style="font-size: 1.1rem; font-weight: 600; margin: 10px 0;">${prod.title}</p>
            <p style="color: #666; margin: 5px 0;">Quantity: ${this.quantity()}</p>
            <p style="color: #B88E2F; font-size: 1.3rem; font-weight: bold; margin: 10px 0;">
              Total: $${(prod.price * this.quantity()).toFixed(2)}
            </p>
          </div>
        `,
        showConfirmButton: true,
        confirmButtonText: 'View Cart',
        confirmButtonColor: '#B88E2F',
        showCancelButton: true,
        cancelButtonText: 'Continue Shopping',
        cancelButtonColor: '#666666',
        customClass: {
          confirmButton: 'swal-confirm-btn',
          cancelButton: 'swal-cancel-btn'
        }
      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/cart']);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

}
