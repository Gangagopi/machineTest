import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './listing.html',
  styleUrl: './listing.css',
})
export class Listing implements OnInit {
  products: any[] = [];
  search: string = '';
  category: string = '';
  loading: boolean = true;
  cartCount: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchProducts();
    this.updateCartCount();
  }

  fetchProducts() {
    this.loading = true;
    let url = `http://localhost:3000/api/products?search=${this.search}&category=${this.category}`;
    this.http.get(url).subscribe(
      (res: any) => {
        this.products = res.products;
        this.loading = false;
      },
      (err) => {
        console.error('Error fetching products', err);
        this.loading = false;
      }
    );
  }

  onSearch() {
    this.fetchProducts();
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    let existing = cart.find((item: any) => item.product._id === product._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ product: product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartCount();
    alert('Added to cart!');
  }

  updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.cartCount = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);
  }
}
