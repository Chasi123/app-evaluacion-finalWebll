import { Component } from '@angular/core';
import { RegistroLibrosService } from '../../service/registro-libros.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registrar-libro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registrar-libro.component.html',
  styleUrl: './registrar-libro.component.css'
})
export class RegistrarLibroComponent {
  titulo: string = '';
  autor: string = '';
  aPublicacion: string = '';
  precio: number = 0;

  constructor(private servicioLibro: RegistroLibrosService) { }


  agregarLibro(formulario: any) {
    this.servicioLibro.guardarLibro(formulario.value).subscribe(() => {
      window.location.reload();
    })
  }
}
