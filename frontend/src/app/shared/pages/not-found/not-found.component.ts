import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 text-center">
          <h1 class="display-1 text-warning">404</h1>
          <h2>Page Not Found</h2>
          <p class="lead mb-4">The page you're looking for doesn't exist.</p>
          <a routerLink="/" class="btn btn-primary">Go to Home</a>
        </div>
      </div>
    </div>
  `,
  standalone: true,
  imports: [RouterLink]
})
export class NotFoundComponent { }
