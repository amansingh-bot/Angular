import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-add-product',
  template: `<div class="container mt-5"><h1>Add Product</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminAddProductComponent { }
