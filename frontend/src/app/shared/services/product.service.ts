import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { Observable } from 'rxjs';
import { Product, ProductRequest } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClient: HttpClientService) { }

  getAllProducts(): Observable<Product[]> {
    return this.httpClient.get<Product[]>('/product/all');
  }

  getProductById(id: number): Observable<Product> {
    return this.httpClient.get<Product>(`/product/${id}`);
  }

  getSellerProducts(userId: number): Observable<Product[]> {
    return this.httpClient.get<Product[]>(`/product/all/${userId}`);
  }

  addProduct(product: ProductRequest): Observable<Product> {
    return this.httpClient.post<Product>('/product/add', product);
  }

  updateProduct(id: number, product: ProductRequest): Observable<Product> {
    return this.httpClient.put<Product>(`/product/update/${id}`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.httpClient.delete<any>(`/product/delete/${id}`);
  }

  getAdminProducts(): Observable<Product[]> {
    return this.httpClient.get<Product[]>('/admin/products/my-products');
  }

  addAdminProduct(product: ProductRequest): Observable<Product> {
    return this.httpClient.post<Product>('/admin/products/add', product);
  }

  updateAdminProduct(id: number, product: ProductRequest): Observable<Product> {
    return this.httpClient.put<Product>(`/admin/products/update/${id}`, product);
  }

  deleteAdminProduct(id: number): Observable<any> {
    return this.httpClient.delete<any>(`/admin/products/delete/${id}`);
  }

  searchProducts(query: string): Observable<Product[]> {
    return this.httpClient.get<Product[]>('/product/search', { q: query });
  }

  filterProducts(params: any): Observable<Product[]> {
    return this.httpClient.get<Product[]>('/product/filter', params);
  }
}
