import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-detail',
  template: `<div class="container mt-5"><h1>Order Detail</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class OrderDetailComponent { }
