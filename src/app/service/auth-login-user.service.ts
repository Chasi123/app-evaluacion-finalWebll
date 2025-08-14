import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthLoginUserService {

  private API_USER = "http://localhost:3000/users"

  constructor(private http: HttpClient) { }

  login(usuario: string, password: string): Observable<boolean> {
    return this.http.get<any>(this.API_USER).pipe(
      map((data) => {
        if (!data) return false;
        const usuarios = Object.values(data);
        const encontrado = usuarios.find(
          (u: any) => u.usuario === usuario && u.password === password
        );
        if (encontrado) {
          localStorage.setItem('usuario', JSON.stringify(encontrado));
          return true;
        }
        return false;
      })
    );
  }
 sesionIniciada = () => {
    return localStorage.getItem('user') != null;
  }

}

