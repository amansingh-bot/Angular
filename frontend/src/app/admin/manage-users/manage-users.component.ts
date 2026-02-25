import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-users',
  template: `<div class="container mt-5"><h1>Manage Users</h1></div>`,
  standalone: true,
  imports: [CommonModule]
})
export class ManageUsersComponent { }
