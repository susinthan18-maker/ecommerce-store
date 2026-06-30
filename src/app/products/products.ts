import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product';
import { Product } from '../models/product';
import { CartService } from '../cart';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule,FormsModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}
  addToCart(product: Product) {
    this.cartService.addToCart(product);
    alert(product.name + ' added to cart');
  }

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  searchText = '';
  selectedCategory = 'All';

categories = ['All', 'Mobile', 'Laptop', 'Accessories'];

get filteredProducts() {
  return this.products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(this.searchText.toLowerCase());

    const matchesCategory =
      this.selectedCategory === 'All' ||
      product.category === this.selectedCategory;

    return matchesSearch && matchesCategory;
  });
}

  
}