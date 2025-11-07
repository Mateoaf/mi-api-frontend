import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs'; // tap nos deja "espiar" la respuesta

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/login'; // URL de tu endpoint de login
  private tokenKey = 'authToken'; // Nombre de la clave en localStorage

  constructor(private http: HttpClient) { }

  /**
   * Llama a la API para loguearse
   */
  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(this.apiUrl, { username, password })
      .pipe(
        // 'tap' nos permite ejecutar código cuando la respuesta es exitosa
        tap(response => {
          // Guardamos el token en la memoria del navegador
          localStorage.setItem(this.tokenKey, response.token);
        })
      );
  }

  /**
   * Cierra sesión (borra el token)
   */
  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  /**
   * Devuelve el token (si existe)
   */
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  /**
   * Comprueba si el usuario está logueado
   */
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }
}