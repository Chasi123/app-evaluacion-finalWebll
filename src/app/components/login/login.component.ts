import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthLoginUserService } from '../../service/auth-login-user.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, HttpClientModule, ReactiveFormsModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  usuario: string = '';
  password: string = '';
  error: string = '';

  constructor(private authServicio: AuthLoginUserService, private router: Router) {}
login() {
  this.authServicio.login(this.usuario, this.password).subscribe({
    next: (esValido) => {
      if (esValido) {
        const redireccion = localStorage.getItem('redirectUrl') || '/home';
        localStorage.removeItem('redirectUrl');
        this.router.navigateByUrl(redireccion);
      } else {
        this.error = "Usuario y contraseña incorrectos";
      }
    },
    error: (err) => {
      console.error("Error al intentar iniciar sesión", err);
      this.error = "Error al conectar con el servidor";
    }
  });
}
}