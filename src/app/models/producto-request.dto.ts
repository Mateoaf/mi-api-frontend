
export interface ProductoRequestDTO {
  nombre: string;
  precio: number;
  categoriaId: number | null; // Lo ponemos como 'number | null' para que el formulario pueda estar vacío
}