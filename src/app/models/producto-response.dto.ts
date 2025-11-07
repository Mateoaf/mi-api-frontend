import { CategoriaDTO } from "./categoria.dto";

export interface ProductoResponseDTO {
  id: number;
  nombre: string;
  precio: number;
  categoria: CategoriaDTO;
}