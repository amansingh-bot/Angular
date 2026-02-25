import { Product } from './product.model';

export interface CartItem {
  id?: number;
  productId: number;
  quantity: number;
  product?: Product;
}

export interface Cart {
  id?: number;
  userId: number;
  items: CartItem[];
  totalPrice?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AddToCartRequest {
  productId: number;
  quantity: number;
}
