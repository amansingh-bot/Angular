import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  template: `<div class="container mt-5"><h1>Checkout</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class CheckoutComponent { }
