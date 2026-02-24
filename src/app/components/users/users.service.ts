import { Injectable, signal } from '@angular/core';
import axios from '../../../interceptors/axios'

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  userSignal = signal<any[]>([])
  

  async getUsers() {
    const config = {
      method: 'post',
      url: '/user/userlist',
      data: ''
    };

    try {
      // IMPORTANTE: usamos 'await' aquí para que la función espere la respuesta
      const response = await axios.request(config);
      this.userSignal.set(response.data);
      console.log('Datos en servicio:', this.userSignal());
      // return response.data; 
    } catch (error) {
      console.error('Error en servicio:', error);
      throw error;
    }
  }
}
