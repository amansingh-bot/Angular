import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  template: `<div class="container mt-5"><h1>Shopping Cart</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class CartComponent { }
