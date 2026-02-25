import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class SellerService {

  constructor(private httpClient: HttpClientService) { }

  getSellerOrders(sellerId: number): Observable<Order[]> {
    return this.httpClient.get<Order[]>(`/seller/orders/${sellerId}`);
  }

  getSellerDashboard(sellerId: number): Observable<any> {
    return this.httpClient.get<any>(`/seller/dashboard/${sellerId}`);
  }

  getSellerStats(sellerId: number): Observable<any> {
    return this.httpClient.get<any>(`/seller/stats/${sellerId}`);
  }

  getSellerProfile(sellerId: number): Observable<any> {
    return this.httpClient.get<any>(`/seller/profile/${sellerId}`);
  }

  updateSellerProfile(sellerId: number, data: any): Observable<any> {
    return this.httpClient.put<any>(`/seller/profile/${sellerId}`, data);
  }
}
