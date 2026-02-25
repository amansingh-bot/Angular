import { Component, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../shared/services/auth.service';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  standalone: true,
  imports: [RouterLink, CommonModule]
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  currentRole: string | null = null;
  isLoggedIn: boolean = false;
  menuOpen: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = user !== null;
    });

    this.authService.currentRole$.subscribe(role => {
      this.currentRole = role;
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        console.error('Logout error:', err);
        this.authService.clearToken();
        this.router.navigate(['/auth/login']);
      }
    });
  }

  get isCustomer(): boolean {
    return this.currentRole === 'CUSTOMER';
  }

  get isSeller(): boolean {
    return this.currentRole === 'SELLER';
  }

  get isAdmin(): boolean {
    return this.currentRole === 'ADMIN';
  }
}
