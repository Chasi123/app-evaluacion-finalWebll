import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistroLibrosService {

  constructor(private http: HttpClient) { }

  private API_LIBROS = "https://app-fire-f34ba-default-rtdb.firebaseio.com"

  guardarLibro(libro: any): Observable<any> {
    return this.http.post(`${this.API_LIBROS}/libros.json`, libro)
  }

  leerLibros(): Observable<any> {
    return this.http.get(`${this.API_LIBROS}/libros.json`);
  }

  buscarLibroById(id: String): Observable<any> {
    return this.http.get(`${this.API_LIBROS}/libros/${id}.json`);
  }

  eliminarLibro(id: string): Observable<any> {
    return this.http.delete(`${this.API_LIBROS}/libros/${id}.json`);
  }

  editarLibro(id: string, libro:any):Observable<any>{
    return this.http.put(`${this.API_LIBROS}/libros/${id}.json`, libro)
  }

}
