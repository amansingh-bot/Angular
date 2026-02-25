# RevShop - Multi-Role E-Commerce Frontend

A comprehensive Angular 18+ e-commerce frontend application designed for the **RevShop** backend (Spring Boot with JWT authentication), supporting multiple user roles: **Customer**, **Seller**, and **Admin**.

## 🚀 Features

### Core Features
- ✅ Multi-role Authentication (Customer, Seller, Admin)
- ✅ JWT Token Management & Storage
- ✅ Role-based Route Guards
- ✅ Product Browsing & Search
- ✅ Shopping Cart Management
- ✅ Order Placement & Tracking
- ✅ User Profile Management
- ✅ Seller Product Management
- ✅ Admin Dashboard & Analytics
- ✅ Responsive Design (Bootstrap 5)
- ✅ Error Handling & Notifications
- ✅ Loading States & Spinners
- ✅ Form Validation

## 📋 Technology Stack

- **Angular**: 18.0.0
- **TypeScript**: 5.2.0
- **Bootstrap**: 5.3.2
- **Angular Material**: 18.0.0
- **RxJS**: 7.8.0
- **JWT Decode**: 4.0.0
- **Angular Forms**: Reactive Forms
- **Angular Router**: Role-based routing
- **HTTP Client**: API communication

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── shared/              # Shared services, guards, models, interceptors
│   │   │   ├── services/        # HTTP, Auth, Product, Cart, Order, Admin, Seller, Storage
│   │   │   ├── guards/          # Auth, Customer, Seller, Admin guards
│   │   │   ├── interceptors/    # JWT Auth interceptor
│   │   │   ├── models/          # TypeScript interfaces
│   │   │   └── pages/           # Error pages (404, 403)
│   │   ├── auth/                # Authentication module
│   │   │   ├── login/           # Login component
│   │   │   ├── register-customer/
│   │   │   ├── register-seller/
│   │   │   └── register-admin/
│   │   ├── customer/            # Customer module
│   │   │   ├── dashboard/
│   │   │   ├── browse-products/
│   │   │   ├── product-detail/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── orders/
│   │   │   ├── order-detail/
│   │   │   └── profile/
│   │   ├── seller/              # Seller module
│   │   │   ├── dashboard/
│   │   │   ├── manage-products/
│   │   │   ├── add-product/
│   │   │   ├── edit-product/
│   │   │   ├── view-orders/
│   │   │   └── profile/
│   │   ├── admin/               # Admin module
│   │   │   ├── dashboard/
│   │   │   ├── manage-products/
│   │   │   ├── add-product/
│   │   │   ├── view-orders/
│   │   │   ├── manage-users/
│   │   │   └── profile/
│   │   ├── layout/              # Layout components
│   │   │   ├── navbar/
│   │   │   └── footer/
│   │   ├── app.component.ts     # Root component
│   │   ├── app.routes.ts        # Route definitions
│   │   └── app.config.ts        # App configuration
│   ├── environments/            # Environment configs
│   ├── styles.css              # Global styles
│   ├── index.html              # HTML entry point
│   └── main.ts                 # Bootstrap entry
├── angular.json                # Angular CLI config
├── tsconfig.json              # TypeScript config
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🔐 Authentication Flow

1. **User Registration**: Choose role (Customer/Seller/Admin) and register
2. **Login**: Authenticate with email and password
3. **JWT Token**: Received token stored in localStorage
4. **HTTP Interceptor**: Token automatically attached to all API requests
5. **Route Guards**: Enforce role-based access control
6. **Logout**: Clear token and redirect to login

## 🛑 Guards & Authorization

### Auth Guard
- Checks if user is logged in
- Redirects to login if not authenticated

### Role Guards
- `CustomerGuard`: Access `/customer/*` routes
- `SellerGuard`: Access `/seller/*` routes
- `AdminGuard`: Access `/admin/*` routes

## 📡 API Integration

### Base URL
```typescript
http://localhost:8080/api  // Development
https://api.revshop.com/api // Production
```

### Required Backend Endpoints

#### Authentication
```
POST   /api/auth/register           - Register customer
POST   /api/auth/register/seller    - Register seller
POST   /api/auth/register/admin     - Register admin
POST   /api/auth/login              - Login (returns token)
POST   /api/auth/logout             - Logout
```

#### Products
```
GET    /api/product/all             - Get all products
GET    /api/product/all/{userId}    - Get seller's products
POST   /api/product/add             - Add product
PUT    /api/product/update/{id}     - Update product
DELETE /api/product/delete/{id}     - Delete product
```

#### Cart
```
POST   /api/cart/add                - Add to cart
GET    /api/cart/{userId}           - View cart
DELETE /api/cart/remove             - Remove from cart
```

#### Orders
```
POST   /api/order/place/{userId}         - Place order
GET    /api/order/history/{userId}       - Get order history
POST   /api/order/{orderId}/address      - Add address
POST   /api/order/{orderId}/payment      - Set payment method
GET    /api/order/addresses/{userId}     - Get saved addresses
GET    /api/admin/orders                 - Get all orders
GET    /api/seller/orders/{sellerId}     - Get seller's orders
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or v22.12+
- npm or yarn

### Installation

1. **Navigate to project directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
# or
ng serve --open
```

4. **Application runs on**
```
http://localhost:4200
```

## 🔧 Configuration

### Environment Variables
Edit `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'  // Update as needed
};
```

### Backend Configuration
Ensure your Spring Boot backend is running on `http://localhost:8080`

## 📚 Service Documentation

### AuthService
```typescript
register(user): Observable<RegisterResponse>
login(credentials): Observable<LoginResponse>
logout(): Observable<any>
isLoggedIn(): boolean
getCurrentUser(): User | null
getCurrentRole(): string | null
hasRole(role): boolean
```

### ProductService
```typescript
getAllProducts(): Observable<Product[]>
getProductById(id): Observable<Product>
getSellerProducts(userId): Observable<Product[]>
addProduct(product): Observable<Product>
updateProduct(id, product): Observable<Product>
deleteProduct(id): Observable<any>
```

### CartService
```typescript
addToCart(userId, request): Observable<any>
viewCart(userId): Observable<CartItem[]>
removeItem(userId, productId): Observable<any>
updateItemQuantity(userId, productId, qty): Observable<any>
getCartCount(userId): Observable<number>
```

### OrderService
```typescript
placeOrder(userId, request): Observable<Order>
getOrderHistory(userId): Observable<Order[]>
getOrdersByStatus(status): Observable<Order[]>
getAllOrders(): Observable<Order[]> (Admin)
getSellerOrders(sellerId): Observable<Order[]>
```

## 🎨 UI Components

### Navbar
- Logo and branding
- Role-based navigation links
- User dropdown menu
- Search bar (Customer)
- Responsive hamburger menu

### Forms
All forms include:
- Real-time validation
- Error messages
- Loading states
- Success notifications
- Bootstrap styling

### Tables
- Responsive design
- Pagination support
- Search & filtering
- Edit/Delete actions

## 🧪 Testing

### Login Credentials (After Backend Setup)

**Customer**
```
Email: customer@example.com
Password: password123
```

**Seller**
```
Email: seller@example.com
Password: password123
```

**Admin**
```
Email: admin@example.com
Password: password123
```

## 🚀 Build for Production

```bash
npm run build
# or
ng build --configuration production
```

Build artifacts are stored in `dist/revshop-frontend/`

## 📦 Dependencies

### Core
- `@angular/core`: 18.0.0
- `@angular/common`: 18.0.0
- `@angular/forms`: 18.0.0
- `@angular/router`: 18.0.0

### UI
- `@angular/material`: 18.0.0
- `bootstrap`: 5.3.2

### Utilities
- `rxjs`: 7.8.0
- `jwt-decode`: 4.0.0

## 🔄 API Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## 📝 Best Practices Implemented

- ✅ Standalone components (Angular 17+)
- ✅ OnPush change detection strategy (optional)
- ✅ TrackBy in *ngFor loops
- ✅ Reactive Forms for complex forms
- ✅ Observable subscriptions with proper cleanup
- ✅ Error handling & user feedback
- ✅ Type safety with TypeScript
- ✅ Role-based access control
- ✅ JWT token management
- ✅ Lazy loading of route modules
- ✅ Responsive design patterns
- ✅ SOLID principles

## 🐛 Troubleshooting

### CORS Errors
Ensure backend has CORS enabled for `http://localhost:4200`

### 401 Unauthorized
- Token may be expired
- localStorage might be cleared
- Backend not returning correct token

### 404 Routes Not Found
- Ensure all components are properly imported
- Check route paths in `app.routes.ts`
- Verify component file exists

## 📞 Support

For issues or questions:
1. Check the backend API endpoints
2. Verify environment configuration
3. Check browser console for errors
4. Ensure backend is running

## 📄 License

This project is part of the RevShop e-commerce platform.

---

**Happy Coding! 🎉**
