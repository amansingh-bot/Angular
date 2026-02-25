import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="container mt-5">
      <div class="row">
        <div class="col-md-12">
          <h1>Customer Dashboard</h1>
          <div class="alert alert-info">
            Welcome to your customer dashboard!
          </div>
          <div class="row mt-4">
            <div class="col-md-4">
              <div class="card">
                <div class="card-body">
                  <h5 class="card-title">Browse Products</h5>
                  <p class="card-text">Explore our wide range of products</p>
                  <a href="/customer/products" class="btn btn-primary">Shop Now</a>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card">
                <div class="card-body">
                  <h5 class="card-title">My Cart</h5>
                  <p class="card-text">View and manage your shopping cart</p>
                  <a href="/customer/cart" class="btn btn-primary">View Cart</a>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="card">
                <div class="card-body">
                  <h5 class="card-title">My Orders</h5>
                  <p class="card-text">Track and manage your orders</p>
                  <a href="/customer/orders" class="btn btn-primary">View Orders</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class DashboardComponent { }
