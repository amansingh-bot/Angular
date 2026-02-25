import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  template: `<div class="container mt-5"><h1>My Orders</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class OrdersComponent { }
