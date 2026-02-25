import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 text-center">
          <h1 class="display-1 text-danger">403</h1>
          <h2>Access Denied</h2>
          <p class="lead mb-4">You don't have permission to access this resource.</p>
          <a routerLink="/" class="btn btn-primary">Go to Home</a>
          <a routerLink="/auth/login" class="btn btn-secondary ms-2">Login</a>
        </div>
      </div>
    </div>
  `,
  standalone: true,
  imports: [RouterLink]
})
export class UnauthorizedComponent { }
