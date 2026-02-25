import { Address } from './address.model';
import { CartItem } from './cart.model';

export interface Order {
  id: number;
  orderId: string;
  userId: number;
  sellerId?: number;
  items: CartItem[];
  totalAmount: number;
  status: 'PLACED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  deliveryAddress: Address;
  paymentMethod: string;
  paymentStatus?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OrderRequest {
  items: CartItem[];
  deliveryAddress: Address;
  paymentMethod: string;
}

export interface PlaceOrderRequest {
  addressId?: number;
  newAddress?: Address;
  paymentMethod: string;
}
