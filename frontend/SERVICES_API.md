# RevShop Frontend - Services API Documentation

Complete API reference for all Angular services.

---

## 1. AuthService

**Location**: `src/app/shared/services/auth.service.ts`

### Methods

#### `register(user: RegisterRequest): Observable<RegisterResponse>`
Register a new customer account.
```typescript
this.authService.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  phone: '1234567890',
  role: 'CUSTOMER'
}).subscribe(response => {
  console.log('Registration successful', response);
});
```

#### `registerSeller(user: RegisterRequest): Observable<RegisterResponse>`
Register a new seller account.

#### `registerAdmin(user: RegisterRequest): Observable<RegisterResponse>`
Register a new admin account.

#### `login(credentials: LoginRequest): Observable<LoginResponse>`
Authenticate user and receive JWT token.
```typescript
this.authService.login({
  email: 'user@example.com',
  password: 'password123'
}).subscribe(response => {
  console.log('Token:', response.token);
  console.log('User:', response.user);
  console.log('Role:', response.role);
});
```

#### `logout(): Observable<any>`
Clear authentication and logout user.
```typescript
this.authService.logout().subscribe(() => {
  console.log('Logged out successfully');
});
```

#### `isLoggedIn(): boolean`
Check if user is currently logged in.
```typescript
if (this.authService.isLoggedIn()) {
  // User is authenticated
}
```

#### `getCurrentUser(): User | null`
Get currently logged-in user object.
```typescript
const user = this.authService.getCurrentUser();
```

#### `getCurrentRole(): string | null`
Get current user's role.
```typescript
const role = this.authService.getCurrentRole();
// Returns: 'CUSTOMER' | 'SELLER' | 'ADMIN' | null
```

#### `getToken(): string | null`
Get stored JWT token.
```typescript
const token = this.authService.getToken();
```

#### `setToken(token: string): void`
Manually set JWT token in storage.

#### `clearToken(): void`
Remove JWT token from storage.

#### `hasRole(role: string): boolean`
Check if user has a specific role.
```typescript
if (this.authService.hasRole('CUSTOMER')) {
  // User is a customer
}
```

#### `hasAnyRole(roles: string[]): boolean`
Check if user has any of the specified roles.
```typescript
if (this.authService.hasAnyRole(['CUSTOMER', 'SELLER'])) {
  // User is customer or seller
}
```

### Observable Subjects

```typescript
currentUser$: Observable<User | null>
currentRole$: Observable<string | null>
```

---

## 2. HttpClientService

**Location**: `src/app/shared/services/http-client.service.ts`

### Methods

#### `get<T>(endpoint: string, params?: any): Observable<T>`
Make GET request to API.
```typescript
this.httpClient.get<Product[]>('/product/all')
  .subscribe(products => console.log(products));
```

#### `post<T>(endpoint: string, body: any): Observable<T>`
Make POST request to API.
```typescript
this.httpClient.post<Product>('/product/add', {
  name: 'Product Name',
  price: 99.99
}).subscribe(result => console.log(result));
```

#### `put<T>(endpoint: string, body: any): Observable<T>`
Make PUT request to API.
```typescript
this.httpClient.put<Product>('/product/update/1', {
  name: 'Updated Name'
}).subscribe(result => console.log(result));
```

#### `delete<T>(endpoint: string): Observable<T>`
Make DELETE request to API.
```typescript
this.httpClient.delete<any>('/product/delete/1')
  .subscribe(() => console.log('Deleted'));
```

#### `postWithParams<T>(endpoint: string, body: any, params?: any): Observable<T>`
POST with query parameters.

---

## 3. ProductService

**Location**: `src/app/shared/services/product.service.ts`

### Methods

#### `getAllProducts(): Observable<Product[]>`
Get all products.

#### `getProductById(id: number): Observable<Product>`
Get specific product by ID.

#### `getSellerProducts(userId: number): Observable<Product[]>`
Get all products from a specific seller.

#### `addProduct(product: ProductRequest): Observable<Product>`
Add new product (seller).

#### `updateProduct(id: number, product: ProductRequest): Observable<Product>`
Update existing product (seller).

#### `deleteProduct(id: number): Observable<any>`
Delete product (seller).

#### `getAdminProducts(): Observable<Product[]>`
Get admin's own products.

#### `addAdminProduct(product: ProductRequest): Observable<Product>`
Add product as admin.

#### `updateAdminProduct(id: number, product: ProductRequest): Observable<Product>`
Update product as admin.

#### `deleteAdminProduct(id: number): Observable<any>`
Delete product as admin.

#### `searchProducts(query: string): Observable<Product[]>`
Search products by keyword.

#### `filterProducts(params: any): Observable<Product[]>`
Filter products by parameters (price, category, etc).

---

## 4. CartService

**Location**: `src/app/shared/services/cart.service.ts`

### Methods

#### `addToCart(userId: number, request: AddToCartRequest): Observable<any>`
Add item to cart.
```typescript
this.cartService.addToCart(userId, {
  productId: 1,
  quantity: 2
}).subscribe();
```

#### `viewCart(userId: number): Observable<CartItem[]>`
Get all items in user's cart.

#### `removeItem(userId: number, productId: number): Observable<any>`
Remove item from cart.

#### `updateItemQuantity(userId: number, productId: number, quantity: number): Observable<any>`
Update item quantity in cart.

#### `getCartCount(userId: number): Observable<number>`
Get total number of items in cart.

#### `clearCart(userId: number): Observable<any>`
Clear entire cart.

#### `getLocalCartCount(): number`
Get cached cart count locally.

### Observable Subjects

```typescript
cartItems$: Observable<CartItem[]>
cartCount$: Observable<number>
```

---

## 5. OrderService

**Location**: `src/app/shared/services/order.service.ts`

### Methods

#### `placeOrder(userId: number, request: PlaceOrderRequest): Observable<Order>`
Create new order.

#### `getOrderHistory(userId: number): Observable<Order[]>`
Get all orders for user.

#### `getOrderById(orderId: string): Observable<Order>`
Get specific order details.

#### `getOrdersByUser(userId: number): Observable<Order[]>`
Get orders for specific user.

#### `addAddressToOrder(orderId: number, address: Address): Observable<Order>`
Add delivery address to order.

#### `setPaymentMethod(orderId: number, paymentMethod: string): Observable<Order>`
Set payment method for order.

#### `getSavedAddresses(userId: number): Observable<Address[]>`
Get user's saved addresses.

#### `saveAddress(userId: number, address: Address): Observable<Address>`
Save new address for user.

#### `getAllOrders(): Observable<Order[]>`
Get all orders in system (admin only).

#### `getSellerOrders(sellerId: number): Observable<Order[]>`
Get orders for specific seller.

#### `updateOrderStatus(orderId: string, status: string): Observable<Order>`
Update order status (admin).

#### `cancelOrder(orderId: string): Observable<Order>`
Cancel order.

---

## 6. SellerService

**Location**: `src/app/shared/services/seller.service.ts`

### Methods

#### `getSellerOrders(sellerId: number): Observable<Order[]>`
Get all orders received by seller.

#### `getSellerDashboard(sellerId: number): Observable<any>`
Get seller dashboard data.

#### `getSellerStats(sellerId: number): Observable<any>`
Get seller statistics.

#### `getSellerProfile(sellerId: number): Observable<any>`
Get seller profile information.

#### `updateSellerProfile(sellerId: number, data: any): Observable<any>`
Update seller profile.

---

## 7. AdminService

**Location**: `src/app/shared/services/admin.service.ts`

### Methods

#### `getAdminDashboard(): Observable<any>`
Get admin dashboard overview.

#### `getAdminStats(): Observable<any>`
Get admin statistics.

#### `getAllOrders(): Observable<Order[]>`
Get all orders in system.

#### `getOrdersByStatus(status: string): Observable<Order[]>`
Filter orders by status.

#### `getAllUsers(): Observable<User[]>`
Get all users.

#### `getUsersByRole(role: string): Observable<User[]>`
Get users filtered by role.

#### `getUserById(userId: number): Observable<User>`
Get specific user details.

#### `updateUserRole(userId: number, role: string): Observable<User>`
Change user's role.

#### `deactivateUser(userId: number): Observable<any>`
Deactivate user account.

#### `activateUser(userId: number): Observable<any>`
Activate user account.

#### `deleteUser(userId: number): Observable<any>`
Delete user account.

#### `addAdmin(data: any): Observable<User>`
Create new admin account.

#### `getSystemMetrics(): Observable<any>`
Get system-wide metrics.

#### `getRevenueStats(startDate?: string, endDate?: string): Observable<any>`
Get revenue statistics for date range.

---

## 8. StorageService

**Location**: `src/app/shared/services/storage.service.ts`

### Methods

#### `setItem(key: string, value: any): void`
Store item in localStorage.
```typescript
this.storageService.setItem('user', userData);
```

#### `getItem(key: string): any`
Retrieve item from localStorage.
```typescript
const user = this.storageService.getItem('user');
```

#### `removeItem(key: string): void`
Remove item from localStorage.
```typescript
this.storageService.removeItem('user');
```

#### `clearAll(): void`
Clear all localStorage.
```typescript
this.storageService.clearAll();
```

#### `getAllKeys(): string[]`
Get all stored keys.
```typescript
const keys = this.storageService.getAllKeys();
```

---

## Common Usage Patterns

### Authentication Flow
```typescript
// Register
this.authService.register(formData).subscribe({
  next: (response) => {
    this.router.navigate(['/auth/login']);
  },
  error: (err) => {
    this.error = err.message;
  }
});

// Login
this.authService.login(credentials).subscribe({
  next: (response) => {
    if (response.role === 'CUSTOMER') {
      this.router.navigate(['/customer/dashboard']);
    }
  }
});

// Check logged in
if (this.authService.isLoggedIn()) {
  // Do something
}

// Logout
this.authService.logout().subscribe(() => {
  this.router.navigate(['/auth/login']);
});
```

### Product Operations
```typescript
// Get all products
this.productService.getAllProducts().subscribe({
  next: (products) => {
    this.products = products;
  },
  error: (err) => {
    console.error('Error loading products', err);
  }
});

// Add product (seller)
this.productService.addProduct({
  name: 'Product',
  price: 99.99,
  stock: 10,
  description: 'Description',
  category: 'Electronics'
}).subscribe({
  next: (product) => {
    console.log('Product added:', product);
  }
});
```

### Cart Operations
```typescript
// Add to cart
this.cartService.addToCart(userId, {
  productId: 1,
  quantity: 2
}).subscribe();

// Get cart items
this.cartService.viewCart(userId).subscribe({
  next: (items) => {
    this.cartItems = items;
  }
});

// Cart count
this.cartService.cartCount$.subscribe({
  next: (count) => {
    this.cartCount = count;
  }
});
```

### Order Operations
```typescript
// Place order
this.orderService.placeOrder(userId, {
  items: cartItems,
  deliveryAddress: address,
  paymentMethod: 'CARD'
}).subscribe({
  next: (order) => {
    console.log('Order placed:', order.orderId);
  }
});

// Get order history
this.orderService.getOrderHistory(userId).subscribe({
  next: (orders) => {
    this.orders = orders;
  }
});
```

---

## Error Handling

All services handle errors through RxJS error operators. Common error scenarios:

```typescript
this.productService.getAllProducts().subscribe({
  next: (data) => {
    // Success
  },
  error: (error) => {
    // Error handling
    console.error('Error:', error.message);
    // Display error to user
  },
  complete: () => {
    // Cleanup if needed
  }
});
```

---

## Type Interfaces

All services use TypeScript interfaces for type safety:

```typescript
// User
interface User {
  id: number;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'SELLER' | 'ADMIN';
}

// Product
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  sellerId: number;
}

// Order
interface Order {
  id: string;
  userId: number;
  items: OrderItem[];
  totalPrice: number;
  status: 'PLACED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
}

// Address
interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
```

---

## Dependency Injection

All services are provided at root level:

```typescript
// In src/app/app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    // Services are automatically provided to all components
    AuthService,
    ProductService,
    CartService,
    OrderService,
    SellerService,
    AdminService,
    HttpClientService,
    StorageService
  ]
};

// Usage in component
constructor(
  private authService: AuthService,
  private productService: ProductService,
  private cartService: CartService
) { }
```

---

## Best Practices

1. **Unsubscribe properly** - Use async pipe or unsubscribe in ngOnDestroy
2. **Error handling** - Always handle errors in subscriptions
3. **Type safety** - Use TypeScript interfaces for all data
4. **Loading states** - Set loading flags during API calls
5. **Caching** - Cache frequently accessed data
6. **Pagination** - Implement pagination for large datasets
7. **Rate limiting** - Add delays for rapid API calls
8. **Token refresh** - Handle token expiration gracefully

---

**Last Updated**: February 25, 2026
