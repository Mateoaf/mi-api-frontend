
import { Component, EventEmitter, Output } from '@angular/core'; // <-- 1. Importar EventEmitter/Output
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- 2. Importar FormsModule
import { CategoriaService } from '../../services/categoria.service';
import { AuthService } from '../../services/auth.service';
import { CategoriaRequestDTO } from '../../models/categoria-request.dto';

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- 3. Añadir FormsModule
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.scss'
})
export class CategoriaFormComponent {
  
  public nombreCategoria: string = ''; // 4. Variable para el input
  
  // 5. El "Avisador": le dirá al padre que algo ha pasado
  @Output() categoriaCreada = new EventEmitter<void>();

  constructor(
    private categoriaService: CategoriaService,
    public authService: AuthService // 6. Público para usarlo en el HTML
  ) {}

  onSubmit(): void {
    const request: CategoriaRequestDTO = { nombre: this.nombreCategoria };

    this.categoriaService.createCategoria(request).subscribe({
      next: () => {
        alert("¡Categoría creada!");
        this.nombreCategoria = ''; // Limpia el input
        this.categoriaCreada.emit(); // 7. ¡Avisa al padre!
      },
      error: (err) => {
        console.error("Error al crear categoría", err);
        alert("Error al crear categoría. ¿Eres Admin?");
      }
    });
  }
}