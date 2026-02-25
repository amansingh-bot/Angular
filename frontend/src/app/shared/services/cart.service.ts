import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Cart, CartItem, AddToCartRequest } from '../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  private cartCountSubject = new BehaviorSubject<number>(0);
  public cartCount$ = this.cartCountSubject.asObservable();

  constructor(private httpClient: HttpClientService) { }

  addToCart(userId: number, request: AddToCartRequest): Observable<any> {
    return this.httpClient.post<any>(`/cart/add`, {
      userId,
      ...request
    }).pipe(
      tap(() => {
        this.updateCartCount(userId);
      })
    );
  }

  viewCart(userId: number): Observable<CartItem[]> {
    return this.httpClient.get<CartItem[]>(`/cart/${userId}`)
      .pipe(
        tap(items => {
          this.cartItemsSubject.next(items);
          this.cartCountSubject.next(items.length);
        })
      );
  }

  removeItem(userId: number, productId: number): Observable<any> {
    return this.httpClient.post<any>(`/cart/remove`, {
      userId,
      productId
    }).pipe(
      tap(() => {
        this.updateCartCount(userId);
      })
    );
  }

  updateItemQuantity(userId: number, productId: number, quantity: number): Observable<any> {
    return this.httpClient.put<any>(`/cart/update`, {
      userId,
      productId,
      quantity
    }).pipe(
      tap(() => {
        this.updateCartCount(userId);
      })
    );
  }

  getCartCount(userId: number): Observable<number> {
    return this.httpClient.get<number>(`/cart/count/${userId}`)
      .pipe(
        tap(count => {
          this.cartCountSubject.next(count);
        })
      );
  }

  clearCart(userId: number): Observable<any> {
    return this.httpClient.post<any>(`/cart/clear`, { userId })
      .pipe(
        tap(() => {
          this.cartItemsSubject.next([]);
          this.cartCountSubject.next(0);
        })
      );
  }

  private updateCartCount(userId: number): void {
    this.getCartCount(userId).subscribe();
  }

  getLocalCartCount(): number {
    return this.cartCountSubject.value;
  }
}
