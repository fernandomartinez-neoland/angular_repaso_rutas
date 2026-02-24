import { Component, inject, signal } from '@angular/core';
import { UsersService } from './users.service';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  private userService = inject(UsersService);
  isLoading = signal(true);

  user = this.userService.userSignal;



  async ngOnInit(){
    try{
      await this.userService.getUsers();
      console.log(this.user())
    }finally{
      this.isLoading.set(false)
    }
  }
}
