import { Injectable } from '@angular/core';
import { HttpClientService } from './http-client.service';
import { StorageService } from './storage.service';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '../models/user.model';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private currentRoleSubject = new BehaviorSubject<string | null>(null);
  public currentRole$ = this.currentRoleSubject.asObservable();

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  private readonly ROLE_KEY = 'user_role';

  constructor(
    private httpClient: HttpClientService,
    private storageService: StorageService
  ) {
    this.loadStoredUser();
  }

  register(user: RegisterRequest): Observable<RegisterResponse> {
    return this.httpClient.post<RegisterResponse>('/auth/register', user);
  }

  registerSeller(user: RegisterRequest): Observable<RegisterResponse> {
    return this.httpClient.post<RegisterResponse>('/auth/register/seller', user);
  }

  registerAdmin(user: RegisterRequest): Observable<RegisterResponse> {
    return this.httpClient.post<RegisterResponse>('/auth/register/admin', user);
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.httpClient.post<LoginResponse>('/auth/login', credentials)
      .pipe(
        tap(response => {
          this.setToken(response.token);
          this.currentUserSubject.next(response.user);
          this.currentRoleSubject.next(response.role);
          this.storageService.setItem(this.USER_KEY, response.user);
          this.storageService.setItem(this.ROLE_KEY, response.role);
        })
      );
  }

  logout(): Observable<any> {
    return this.httpClient.post<any>('/auth/logout', {})
      .pipe(
        tap(() => {
          this.clearToken();
          this.currentUserSubject.next(null);
          this.currentRoleSubject.next(null);
          this.storageService.removeItem(this.USER_KEY);
          this.storageService.removeItem(this.ROLE_KEY);
        })
      );
  }

  setToken(token: string): void {
    this.storageService.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.storageService.getItem(this.TOKEN_KEY);
  }

  clearToken(): void {
    this.storageService.removeItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    try {
      const decoded: any = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp && decoded.exp > currentTime;
    } catch (error) {
      return false;
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getCurrentRole(): string | null {
    return this.currentRoleSubject.value;
  }

  private loadStoredUser(): void {
    const user = this.storageService.getItem(this.USER_KEY);
    const role = this.storageService.getItem(this.ROLE_KEY);
    if (user) {
      this.currentUserSubject.next(user);
    }
    if (role) {
      this.currentRoleSubject.next(role);
    }
  }

  hasRole(role: string): boolean {
    return this.getCurrentRole() === role;
  }

  hasAnyRole(roles: string[]): boolean {
    const currentRole = this.getCurrentRole();
    return currentRole ? roles.includes(currentRole) : false;
  }
}
