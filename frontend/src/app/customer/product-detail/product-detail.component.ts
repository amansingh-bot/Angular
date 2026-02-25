import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  template: `<div class="container mt-5"><h1>Product Detail</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class ProductDetailComponent { }
