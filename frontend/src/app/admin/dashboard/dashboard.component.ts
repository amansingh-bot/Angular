import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  template: `<div class="container mt-5"><h1>Admin Dashboard</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class AdminDashboardComponent { }
