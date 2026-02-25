import { Routes } from '@angular/router';
import { AuthGuard } from './shared/guards/auth.guard';
import { CustomerGuard } from './shared/guards/customer.guard';
import { SellerGuard } from './shared/guards/seller.guard';
import { AdminGuard } from './shared/guards/admin.guard';
import { LoginComponent } from './auth/login/login.component';

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    redirectTo: '/customer/dashboard'
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        component: LoginComponent
      },
      {
        path: 'register',
        loadComponent: () => import('./auth/register-customer/register-customer.component')
          .then(m => m.RegisterCustomerComponent)
      },
      {
        path: 'register-seller',
        loadComponent: () => import('./auth/register-seller/register-seller.component')
          .then(m => m.RegisterSellerComponent)
      },
      {
        path: 'register-admin',
        loadComponent: () => import('./auth/register-admin/register-admin.component')
          .then(m => m.RegisterAdminComponent)
      }
    ]
  },
  {
    path: 'customer',
    canActivate: [AuthGuard, CustomerGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./customer/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./customer/browse-products/browse-products.component')
          .then(m => m.BrowseProductsComponent)
      },
      {
        path: 'products/:id',
        loadComponent: () => import('./customer/product-detail/product-detail.component')
          .then(m => m.ProductDetailComponent)
      },
      {
        path: 'cart',
        loadComponent: () => import('./customer/cart/cart.component')
          .then(m => m.CartComponent)
      },
      {
        path: 'checkout',
        loadComponent: () => import('./customer/checkout/checkout.component')
          .then(m => m.CheckoutComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./customer/orders/orders.component')
          .then(m => m.OrdersComponent)
      },
      {
        path: 'orders/:id',
        loadComponent: () => import('./customer/order-detail/order-detail.component')
          .then(m => m.OrderDetailComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./customer/profile/profile.component')
          .then(m => m.ProfileComponent)
      }
    ]
  },
  {
    path: 'seller',
    canActivate: [AuthGuard, SellerGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./seller/dashboard/dashboard.component')
          .then(m => m.SellerDashboardComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./seller/manage-products/manage-products.component')
          .then(m => m.ManageProductsComponent)
      },
      {
        path: 'products/add',
        loadComponent: () => import('./seller/add-product/add-product.component')
          .then(m => m.AddProductComponent)
      },
      {
        path: 'products/edit/:id',
        loadComponent: () => import('./seller/edit-product/edit-product.component')
          .then(m => m.EditProductComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./seller/view-orders/view-orders.component')
          .then(m => m.ViewOrdersComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./seller/profile/profile.component')
          .then(m => m.SellerProfileComponent)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [AuthGuard, AdminGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./admin/dashboard/dashboard.component')
          .then(m => m.AdminDashboardComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./admin/manage-products/manage-products.component')
          .then(m => m.AdminManageProductsComponent)
      },
      {
        path: 'products/add',
        loadComponent: () => import('./admin/add-product/add-product.component')
          .then(m => m.AdminAddProductComponent)
      },
      {
        path: 'products/edit/:id',
        loadComponent: () => import('./admin/manage-products/manage-products.component')
          .then(m => m.AdminManageProductsComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./admin/view-orders/view-orders.component')
          .then(m => m.AdminViewOrdersComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./admin/manage-users/manage-users.component')
          .then(m => m.ManageUsersComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./admin/profile/profile.component')
          .then(m => m.AdminProfileComponent)
      }
    ]
  },
  {
    path: 'profile',
    canActivate: [AuthGuard],
    loadComponent: () => import('./customer/profile/profile.component')
      .then(m => m.ProfileComponent)
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./shared/pages/unauthorized/unauthorized.component')
      .then(m => m.UnauthorizedComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./shared/pages/not-found/not-found.component')
      .then(m => m.NotFoundComponent)
  }
];
