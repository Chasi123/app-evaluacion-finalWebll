import { Component } from '@angular/core';
import { RegistroUserService } from '../../service/registro-user.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-registrar-usuarios',
  standalone: true,
  imports: [FormsModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './registrar-usuarios.component.html',
  styleUrl: './registrar-usuarios.component.css'
})
export class RegistrarUsuariosComponent {

  constructor(private http: HttpClient) { }
  usuario: string = '';
  password: string = '';
  nombre: string = '';
  registrarUsuario() {
    const nuevoUsuario = {
      nombre: this.nombre,
      usuario: this.usuario,
      password: this.password
    };

    this.http.post('http://localhost:3000/users', nuevoUsuario)
      .subscribe({
        next: () => {
          alert('Usuario registrado correctamente');
        },
        error: (err) => {
          console.error('Error al registrar', err);
        }
      });
  }
}
