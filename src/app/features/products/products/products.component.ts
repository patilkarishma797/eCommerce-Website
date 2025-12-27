import { Component , computed, effect, OnInit, signal  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FakestoreApiService } from '../../../core/api/fakestore-api.service';
import { Product } from '../../../core/models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent  implements OnInit{
 products = signal<Product[]>([]);
  categories = signal<string[]>([]);
  selectedCategory = signal<string>('all');
  loading = signal<boolean>(true);

  constructor(private api: FakestoreApiService) {

  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.api.getCategories().subscribe({
      next: (categories) => this.categories.set(['all', ...categories]),
      error: (err) => console.error('Error loading categories:', err)
    });
  }

  loadProducts(): void {
    this.loading.set(true);
    this.api.getAllProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.loading.set(false);
      }
    });
  }

  filterByCategory(category: string): void {
    this.selectedCategory.set(category);
    this.loading.set(true);

    if (category === 'all') {
      this.loadProducts();
    } else {
      this.api.getProductsByCategory(category).subscribe({
        next: (products) => {
          this.products.set(products);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error filtering products:', err);
          this.loading.set(false);
        }
      });
    }
  }
}
