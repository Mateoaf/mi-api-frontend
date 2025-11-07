import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core'; // <-- 1. Importar EventEmitter y Output
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- 2. Importar FormsModule
//import { CategoriaService } from '../../services/categoria.service';
import { ProductoService } from '../../services/producto.service';
import { CategoriaDTO } from '../../models/categoria.dto';
import { ProductoResponseDTO } from '../../models/producto-response.dto';
import { ProductoRequestDTO } from '../../models/producto-request.dto';
import { AuthService } from '../../services/auth.service'; // <-- 3. Importar AuthService (para saber si es admin)

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- 4. Añadir FormsModule
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.scss'
})
export class ProductoFormComponent implements OnChanges {
  // 4. ¡NUEVO @Input! El padre (AppComponent) le pasará el producto a editar.
  @Input() public productoAEditar: ProductoResponseDTO | null = null;
  
  // (Este @Input ya lo teníamos)
  @Input() public categorias: CategoriaDTO[] = [];
  
  // (Este @Output ya lo teníamos)
  @Output() productoCreado = new EventEmitter<void>();
  // 5. ¡NUEVO @Output! Para avisar al padre cuando terminemos de editar.
  @Output() formularioGuardado = new EventEmitter<void>();
  @Output() edicionCancelada = new EventEmitter<void>(); // Para el botón de cancelar

  public modoEdicion = false;
  // 5. Variables para el formulario
  public modeloFormulario: ProductoRequestDTO = { // 7. Renombramos la variable
    nombre: '',
    precio: 0.0,
    categoriaId: null
  };
  

  // 7. Inyectamos todos los servicios que necesitamos
  constructor(
    
    private productoService: ProductoService,
    public authService: AuthService // Lo hacemos público para usarlo en el HTML
  ) {}

  // 8. ¡NUEVO MÉTODO! Se ejecuta CADA VEZ que un @Input cambia.
  ngOnChanges(changes: SimpleChanges): void {
    // Comprobamos si el @Input 'productoAEditar' ha cambiado
    if (changes['productoAEditar'] && changes['productoAEditar'].currentValue) {
      // --- MODO UPDATE ---
      // Si nos han pasado un producto, rellenamos el formulario
      const producto = changes['productoAEditar'].currentValue as ProductoResponseDTO;
      this.modoEdicion = true;
      this.modeloFormulario = {
        nombre: producto.nombre,
        precio: producto.precio,
        categoriaId: producto.categoria.id // ¡Importante! Sacamos el ID de la categoría
      };
    } else {
      // --- MODO CREATE ---
      // Si 'productoAEditar' es null, reseteamos el formulario
      this.modoEdicion = false;
      this.resetFormulario();
    }
  }

  // 9. ¡MÉTODO onSubmit() ACTUALIZADO!
  onSubmit(): void {
    if (!this.modeloFormulario.categoriaId) {
      alert("Por favor, selecciona una categoría.");
      return;
    }

    if (this.modoEdicion && this.productoAEditar) {
      // --- Lógica de UPDATE ---
      this.productoService.updateProducto(this.productoAEditar.id, this.modeloFormulario).subscribe({
        next: () => {
          alert("¡Producto actualizado!");
          this.formularioGuardado.emit(); // Avisa al padre
        },
        error: (err) => this.handleError(err, "actualizar")
      });
    } else {
      // --- Lógica de CREATE (la que ya teníamos) ---
      this.productoService.createProducto(this.modeloFormulario).subscribe({
        next: () => {
          alert("¡Producto creado!");
          this.formularioGuardado.emit(); // Avisa al padre (nombre genérico)
        },
        error: (err) => this.handleError(err, "crear")
      });
    }
  }
  
  // 10. ¡NUEVO! Botón de cancelar
  cancelarEdicion(): void {
    this.edicionCancelada.emit(); // Avisa al padre que cancele
  }

  private resetFormulario(): void {
    this.modeloFormulario = { nombre: '', precio: 0.0, categoriaId: null };
  }
  
  private handleError(err: any, accion: string): void {
     console.error(`Error al ${accion} producto`, err);
     alert(`Error al ${accion} el producto. ¿Estás logueado como Admin?`);
  }
  

  
}