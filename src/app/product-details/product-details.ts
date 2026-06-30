import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
import { Location } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetailsComponent implements OnInit {

  product: Product | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private location: Location
  ) {}

  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');

    if (!idParam) {
      this.loading = false;
      this.error = 'Invalid product id';
      return;
    }

    const id = Number(idParam);

    if (isNaN(id)) {
      this.loading = false;
      this.error = 'Product id is not a number';
      return;
    }

    const found = this.productService
      .getProducts()
      .find(p => p.id === id);

    if (!found) {
      this.loading = false;
      this.error = 'Product not found';
      return;
    }

    this.product = found;
    this.loading = false;
  }

  // ✅ ONLY THIS IS VALID
  goBack(): void {
    this.location.back();
  }
}