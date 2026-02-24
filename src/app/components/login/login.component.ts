import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import axios from '../../../interceptors/axios';
import { AdminService } from '../../services/admin.service';


@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  constructor(private admin:AdminService){ }
  email = signal(''); 
  password = signal('');


  // aqui hacemos la conexion con la bd
  onSubmit() {
    console.log(this.email())
    console.log(this.password())
    let data = JSON.stringify({
      "email": this.email(),
      "password": this.password()
    });

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'user/login',
      headers: {
        'Content-Type': 'application/json',

      },
      data: data
    };

    axios.request(config)
      .then((response) => {
        const UserData=response.data
        if(UserData.message.token){
          this.admin.isAdmin.set(true)
          console.log(this.admin.isAdmin())
          localStorage.setItem("token", UserData.message.token)
        }
        console.log(UserData.message.token);
      })
      .catch((error) => {
        console.log(error);
      });
  }
}
