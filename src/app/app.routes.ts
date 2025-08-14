import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistrarLibroComponent } from './components/registrar-libro/registrar-libro.component';
import { LibrosComponent } from './components/libros/libros.component';
import { RegistrarUsuariosComponent } from './components/registrar-usuarios/registrar-usuarios.component';
import { HomeComponent } from './components/home/home.component';
import { LoginGuard } from './guards/login.guard';


export const routes: Routes = [
    {path: "login" , component: LoginComponent },
    {path: "registrarLibro" , component: RegistrarLibroComponent},
    {path: "libros" , component: LibrosComponent },
    {path: "registro" , component: RegistrarUsuariosComponent },
    {path: "home" , component: HomeComponent },

];
