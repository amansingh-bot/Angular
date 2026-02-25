import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { Observable } from 'rxjs';
import { Order, PlaceOrderRequest } from '../models/order.model';
import { Address } from '../models/address.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private httpClient: HttpClientService) { }

  placeOrder(userId: number, request: PlaceOrderRequest): Observable<Order> {
    return this.httpClient.post<Order>(`/order/place/${userId}`, request);
  }

  getOrderHistory(userId: number): Observable<Order[]> {
    return this.httpClient.get<Order[]>(`/order/history/${userId}`);
  }

  getOrderById(orderId: string): Observable<Order> {
    return this.httpClient.get<Order>(`/order/${orderId}`);
  }

  getOrdersByUser(userId: number): Observable<Order[]> {
    return this.httpClient.get<Order[]>(`/order/user/${userId}`);
  }

  addAddressToOrder(orderId: number, address: Address): Observable<Order> {
    return this.httpClient.post<Order>(`/order/${orderId}/address`, address);
  }

  setPaymentMethod(orderId: number, paymentMethod: string): Observable<Order> {
    return this.httpClient.post<Order>(`/order/${orderId}/payment`, { paymentMethod });
  }

  getSavedAddresses(userId: number): Observable<Address[]> {
    return this.httpClient.get<Address[]>(`/order/addresses/${userId}`);
  }

  saveAddress(userId: number, address: Address): Observable<Address> {
    return this.httpClient.post<Address>(`/order/address/save/${userId}`, address);
  }

  getAllOrders(): Observable<Order[]> {
    return this.httpClient.get<Order[]>('/admin/orders');
  }

  getSellerOrders(sellerId: number): Observable<Order[]> {
    return this.httpClient.get<Order[]>(`/seller/orders/${sellerId}`);
  }

  updateOrderStatus(orderId: string, status: string): Observable<Order> {
    return this.httpClient.put<Order>(`/order/${orderId}/status`, { status });
  }

  cancelOrder(orderId: string): Observable<Order> {
    return this.httpClient.post<Order>(`/order/${orderId}/cancel`, {});
  }
}
