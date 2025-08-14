import { Component, Pipe } from '@angular/core';
import { RegistroLibrosService } from '../../service/registro-libros.service';
import { TituloLibroPipe } from '../../pipes/titulo-libro.pipe';
import { PrecioPipe } from '../../pipes/precio.pipe';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [TituloLibroPipe, PrecioPipe],
  templateUrl: './libros.component.html',
  styleUrl: './libros.component.css'
})
export class LibrosComponent {

  constructor(private servicioLibro: RegistroLibrosService) { }

  libros: any[] = [];

  ngOnInit() {
    this.servicioLibro.leerLibros().subscribe(data => {
      this.libros = Object.keys(data).map(key =>({
        id: key, ...data[key]
      }))
    })
  }

  eliminar(id: string): void {
    this.servicioLibro.eliminarLibro(id).subscribe(data => {
      this.libros = this.libros.filter(libro => libro.id != id )
    }, error => {
      console.error(error);
    });
  }
}


