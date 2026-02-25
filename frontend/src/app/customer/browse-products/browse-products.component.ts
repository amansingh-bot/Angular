import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-browse-products',
  template: `
    <div class="container mt-5">
      <h1>Browse Products</h1>
      <div class="alert alert-info">
        Product browsing component
      </div>
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class BrowseProductsComponent { }
