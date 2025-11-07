import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoriaDTO } from '../models/categoria.dto'; // ¡Reutilizamos el DTO!
import { CategoriaRequestDTO } from '../models/categoria-request.dto';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private apiUrl = 'http://localhost:8080/api/categorias';

  constructor(private http: HttpClient) { }

  /**
   * Obtiene TODAS las categorías.
   * Es público (permitAll), no necesita token.
   */
  getAllCategorias(): Observable<CategoriaDTO[]> {
    return this.http.get<CategoriaDTO[]>(this.apiUrl);
  }
  createCategoria(categoria: CategoriaRequestDTO): Observable<CategoriaDTO> {
    return this.http.post<CategoriaDTO>(this.apiUrl, categoria);
  }
}