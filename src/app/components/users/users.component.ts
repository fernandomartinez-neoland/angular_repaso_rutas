import { Component, inject, signal } from '@angular/core';
import { UsersService } from './users.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  private userService = inject(UsersService);
  isLoading = signal(true);
  router=inject(Router)
  user = this.userService.userSignal;

  token = localStorage.getItem("token");

  async ngOnInit() {
    try {
      console.log(this.token)
      if (!this.token) {
        this.router.navigate(['/login']); // Redirección
      }
      await this.userService.getUsers();
      console.log(this.user())
    } finally {
      this.isLoading.set(false)
    }
  }
}
