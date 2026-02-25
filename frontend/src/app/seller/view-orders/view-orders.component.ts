import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-orders',
  template: `<div class="container mt-5"><h1>Orders</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class ViewOrdersComponent { }
