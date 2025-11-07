import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // 1. Importa el cliente HTTP
import { Observable } from 'rxjs'; // 2. Importa "Observables" (la forma de Angular de manejar datos asíncronos)
import { ProductoResponseDTO } from '../models/producto-response.dto';
import { ProductoRequestDTO } from '../models/producto-request.dto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  // 3. Define la URL de tu backend
  private apiUrl = 'http://localhost:8080/api/productos';

  // 4. Inyecta el cliente HTTP (como hacías con el Repository)
  constructor(private http: HttpClient) { }

  // 5. Crea el método que llama a tu API
  getAllProductos(): Observable<ProductoResponseDTO[]> {
    // Es un GET que espera recibir un array de ProductoResponseDTO
    return this.http.get<ProductoResponseDTO[]>(this.apiUrl);
  }
  // ... (en src/app/services/producto.service.ts) ...

  // ... (método getAllProductos) ...

  deleteProducto(id: number): Observable<void> {
    // ¡El Interceptor añadirá el token a esta petición automáticamente!
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  createProducto(producto: ProductoRequestDTO): Observable<any> {
    return this.http.post(this.apiUrl, producto);
  }
  updateProducto(id: number, producto: ProductoRequestDTO): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }
}