import { Component, OnInit } from '@angular/core'; // 1. Importa OnInit
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ProductoService } from './services/producto.service'; // 2. Importa tu servicio
import { CategoriaService } from './services/categoria.service';
import { ProductoResponseDTO } from './models/producto-response.dto';
import { LoginComponent } from './components/login/login.component';
import { ProductoFormComponent } from './components/producto-form/producto-form.component';
import { CategoriaFormComponent } from './components/categoria-form/categoria-form.component';
import { CategoriaDTO } from './models/categoria.dto';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, LoginComponent, ProductoFormComponent,CategoriaFormComponent], // 3. CommonModule nos da *ngFor
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
// ... (imports, etc.) ...
export class AppComponent implements OnInit {
  
  public productos: ProductoResponseDTO[] = [];
  public categorias: CategoriaDTO[] = [];
  public productoSeleccionado: ProductoResponseDTO | null = null;
  
  constructor(private productoService: ProductoService, 
    private categoriaService: CategoriaService) {}

  ngOnInit(): void {
    this.cargarProductos(); // 1. Mueve la lógica a un método separado
    this.cargarCategorias(); // 2. Cargar categorías al iniciar
  }

  // 2. Método para cargar (o recargar) los productos
  cargarProductos(): void {
    this.productoService.getAllProductos().subscribe({
      next: (data) => { this.productos = data; },
      error: (err) => { console.error("Error al cargar productos", err); }
    });
  }

  cargarCategorias(): void {
    this.categoriaService.getAllCategorias().subscribe({
      next: (data) => { this.categorias = data; },
      error: (err) => { console.error("Error al cargar categorías", err); }
    });
  }

  // 3. ¡NUEVO MÉTODO! El que se llama al hacer clic
  onDelete(id: number): void {
    if (confirm("¿Estás seguro de que quieres borrar este producto?")) {
      
      this.productoService.deleteProducto(id).subscribe({
        next: () => {
          // ¡Éxito!
          alert("¡Producto borrado!");
          this.cargarProductos(); // Vuelve a cargar la lista para que desaparezca
        },
        error: (err) => {
          // ¡Fallo!
          console.error("Error al borrar", err);
          alert("Error al borrar: ¿Tienes permisos de Admin?");
        }
      });
    }
  }
  // 2. ¡NUEVO MÉTODO! Se llama al pulsar "Editar" en la lista
  onEditar(producto: ProductoResponseDTO): void {
    this.productoSeleccionado = producto;
  }
  
  // 3. ¡NUEVO MÉTODO! Se llama cuando el formulario (hijo) avisa
  onFormularioGuardado(): void {
    this.cargarProductos(); // Recarga los productos
    this.productoSeleccionado = null; // Resetea el formulario a modo "Crear"
  }
  
  // 4. ¡NUEVO MÉTODO! Se llama cuando el hijo pulsa "Cancelar"
  onEdicionCancelada(): void {
    this.productoSeleccionado = null; // Resetea el formulario
  }
}