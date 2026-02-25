import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail', template: `<div class="container mt-5"><h1>Product Detail</h1></div>`, standalone: true, imports: [CommonModule] })
export class ProductDetailComponent { }

// Cart Component
@Component({ selector: 'app-cart', template: `<div class="container mt-5"><h1>Shopping Cart</h1></div>`, standalone: true, imports: [CommonModule] })
export class CartComponent { }

// Checkout Component
@Component({ selector: 'app-checkout', template: `<div class="container mt-5"><h1>Checkout</h1></div>`, standalone: true, imports: [CommonModule] })
export class CheckoutComponent { }

// Orders Component
@Component({ selector: 'app-orders', template: `<div class="container mt-5"><h1>My Orders</h1></div>`, standalone: true, imports: [CommonModule] })
export class OrdersComponent { }

// Order Detail Component
@Component({ selector: 'app-order-detail', template: `<div class="container mt-5"><h1>Order Detail</h1></div>`, standalone: true, imports: [CommonModule] })
export class OrderDetailComponent { }

// Profile Component
@Component({ selector: 'app-profile', template: `<div class="container mt-5"><h1>My Profile</h1></div>`, standalone: true, imports: [CommonModule] })
export class ProfileComponent { }
