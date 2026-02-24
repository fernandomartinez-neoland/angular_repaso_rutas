import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdminService } from './services/admin.service';
@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.component.css'
})
export class App {
  private adminService = inject(AdminService);
  protected readonly title = signal('angular_repaso_rutas');
  isMenuOpen = signal(false);
  admin=this.adminService.isAdmin;
  toggleMenu() {
    this.isMenuOpen.update(val => !val);
  }
}
