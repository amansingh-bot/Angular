import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private httpClient: HttpClientService) { }

  getAdminDashboard(): Observable<any> {
    return this.httpClient.get<any>('/admin/dashboard');
  }

  getAdminStats(): Observable<any> {
    return this.httpClient.get<any>('/admin/stats');
  }

  getAllOrders(): Observable<Order[]> {
    return this.httpClient.get<Order[]>('/admin/orders');
  }

  getOrdersByStatus(status: string): Observable<Order[]> {
    return this.httpClient.get<Order[]>('/admin/orders', { status });
  }

  getAllUsers(): Observable<User[]> {
    return this.httpClient.get<User[]>('/admin/users');
  }

  getUsersByRole(role: string): Observable<User[]> {
    return this.httpClient.get<User[]>('/admin/users', { role });
  }

  getUserById(userId: number): Observable<User> {
    return this.httpClient.get<User>(`/admin/users/${userId}`);
  }

  updateUserRole(userId: number, role: string): Observable<User> {
    return this.httpClient.put<User>(`/admin/users/${userId}/role`, { role });
  }

  deactivateUser(userId: number): Observable<any> {
    return this.httpClient.post<any>(`/admin/users/${userId}/deactivate`, {});
  }

  activateUser(userId: number): Observable<any> {
    return this.httpClient.post<any>(`/admin/users/${userId}/activate`, {});
  }

  deleteUser(userId: number): Observable<any> {
    return this.httpClient.delete<any>(`/admin/users/${userId}`);
  }

  addAdmin(data: any): Observable<User> {
    return this.httpClient.post<User>('/auth/register/admin', data);
  }

  getSystemMetrics(): Observable<any> {
    return this.httpClient.get<any>('/admin/metrics');
  }

  getRevenueStats(startDate?: string, endDate?: string): Observable<any> {
    const params = { startDate, endDate };
    return this.httpClient.get<any>('/admin/revenue', params);
  }
}
