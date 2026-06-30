import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
  // ================= MOBILE (20) =================
    { id: 1, name: 'iPhone 16', price: 79999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Latest Apple smartphone' },
    { id: 2, name: 'Samsung Galaxy S25', price: 69999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Samsung flagship phone' },
    { id: 3, name: 'OnePlus 12', price: 59999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Fast Android performance' },
    { id: 4, name: 'Xiaomi 14', price: 49999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Value flagship phone' },
    { id: 5, name: 'Realme GT 6', price: 39999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Performance focused phone' },
    { id: 6, name: 'Google Pixel 9', price: 74999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Best camera experience' },
    { id: 7, name: 'iQOO 12', price: 52999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Gaming performance phone' },
    { id: 8, name: 'Vivo X100', price: 64999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Camera flagship phone' },
    { id: 9, name: 'Oppo Find X7', price: 68999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Premium design phone' },
    { id: 10, name: 'Motorola Edge 50', price: 44999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Clean Android UI' },
    { id: 11, name: 'Nothing Phone 2', price: 39999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Unique transparent design' },
    { id: 12, name: 'Samsung A55', price: 34999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Mid-range Samsung phone' },
    { id: 13, name: 'Redmi Note 13 Pro', price: 27999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Budget camera phone' },
    { id: 14, name: 'POCO F6', price: 32999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Gaming budget phone' },
    { id: 15, name: 'Infinix Zero Ultra', price: 29999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Fast charging phone' },
    { id: 16, name: 'Tecno Phantom X2', price: 44999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Premium Tecno phone' },
    { id: 17, name: 'Lava Agni 2', price: 19999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Indian performance phone' },
    { id: 18, name: 'Samsung S24 Ultra', price: 119999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Ultra flagship phone' },
    { id: 19, name: 'iPhone 15', price: 69999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Previous Apple flagship' },
    { id: 20, name: 'Google Pixel 8a', price: 45999, image: 'https://via.placeholder.com/250', category: 'Mobile', description: 'Affordable Pixel phone' },

  // ================= LAPTOP (15) =================
    { id: 21, name: 'MacBook Air M3', price: 114999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Light Apple laptop' },
    { id: 22, name: 'MacBook Pro M3', price: 199999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Powerful Apple laptop' },
    { id: 23, name: 'Dell XPS 13', price: 99999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Premium Windows laptop' },
    { id: 24, name: 'HP Spectre x360', price: 109999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Convertible laptop' },
    { id: 25, name: 'Lenovo ThinkPad X1', price: 129999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Business laptop' },
    { id: 26, name: 'Asus ROG Strix G16', price: 149999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Gaming laptop' },
    { id: 27, name: 'Acer Predator Helios', price: 139999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'High-end gaming laptop' },
    { id: 28, name: 'MSI GF63 Thin', price: 79999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Budget gaming laptop' },
    { id: 29, name: 'HP Pavilion 15', price: 64999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Everyday laptop' },
    { id: 30, name: 'Dell Inspiron 14', price: 59999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Student laptop' },
    { id: 31, name: 'Lenovo IdeaPad Slim 5', price: 54999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Budget productivity laptop' },
    { id: 32, name: 'Asus ZenBook 14', price: 89999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Ultra portable laptop' },
    { id: 33, name: 'MacBook Air M2', price: 99999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Older Apple laptop' },
    { id: 34, name: 'Samsung Galaxy Book 4', price: 94999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Samsung laptop' },
    { id: 35, name: 'LG Gram 16', price: 119999, image: 'https://via.placeholder.com/250', category: 'Laptop', description: 'Ultra light laptop' },

  // ================= ACCESSORIES (10) =================
    { id: 36, name: 'iPhone 16 Case', price: 1999, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Shockproof case' },
    { id: 37, name: 'Screen Protector Glass', price: 499, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Display protection' },
    { id: 38, name: 'Wireless Charger', price: 2999, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Fast charging pad' },
    { id: 39, name: 'Laptop Sleeve 15-inch', price: 1499, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Protective sleeve' },
    { id: 40, name: 'USB-C Hub', price: 3499, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Multi-port adapter' },
    { id: 41, name: 'Headphone Stand', price: 1299, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Desk stand' },
    { id: 42, name: 'AirPods Case Cover', price: 999, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Protective cover' },
    { id: 43, name: 'Smartwatch Strap', price: 799, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Replaceable strap' },
    { id: 44, name: 'Watch Screen Guard', price: 599, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Scratch protection' },
    { id: 45, name: 'Bluetooth Keyboard', price: 2499, image: 'https://via.placeholder.com/250', category: 'Accessories', description: 'Wireless typing' }
  ];

  getProducts(): Product[] {
    return this.products;
  }
}