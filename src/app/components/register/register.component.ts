import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import axios from '../../../interceptors/axios'

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  name = signal('')
  email = signal('')
  password = signal('')
  address = signal('')
  onRegister() {
    let data = JSON.stringify({
      "nombre": this.name(),
      "direccion": this.address(),
      "correo": this.email(),
      "password": this.password()
    });

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: '/user/register',
      headers: {
        'Content-Type': 'application/json'
      },
      data: data
    };

    axios.request(config)
      .then((response) => {
        console.log(JSON.stringify(response.data));
      })
      .catch((error) => {
        console.log(error);
      });

  }
}
