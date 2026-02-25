import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-product',
  template: `<div class="container mt-5"><h1>Edit Product</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class EditProductComponent { }
