import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seller-dashboard',
  template: `<div class="container mt-5"><h1>Seller Dashboard</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class SellerDashboardComponent { }

@Component({
  selector: 'app-manage-products',
  template: `<div class="container mt-5"><h1>Manage Products</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class ManageProductsComponent { }

@Component({
  selector: 'app-add-product',
  template: `<div class="container mt-5"><h1>Add Product</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AddProductComponent { }

@Component({
  selector: 'app-edit-product',
  template: `<div class="container mt-5"><h1>Edit Product</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class EditProductComponent { }

@Component({
  selector: 'app-view-orders',
  template: `<div class="container mt-5"><h1>Orders</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class ViewOrdersComponent { }

@Component({
  selector: 'app-seller-profile',
  template: `<div class="container mt-5"><h1>Seller Profile</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class SellerProfileComponent { }
