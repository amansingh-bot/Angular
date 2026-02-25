import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  template: `<div class="container mt-5"><h1>Admin Dashboard</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminDashboardComponent { }

@Component({
  selector: 'app-admin-manage-products',
  template: `<div class="container mt-5"><h1>Manage Products</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminManageProductsComponent { }

@Component({
  selector: 'app-admin-add-product',
  template: `<div class="container mt-5"><h1>Add Product</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminAddProductComponent { }

@Component({
  selector: 'app-admin-view-orders',
  template: `<div class="container mt-5"><h1>All Orders</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminViewOrdersComponent { }

@Component({
  selector: 'app-manage-users',
  template: `<div class="container mt-5"><h1>Manage Users</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class ManageUsersComponent { }

@Component({
  selector: 'app-admin-profile',
  template: `<div class="container mt-5"><h1>Admin Profile</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminProfileComponent { }
