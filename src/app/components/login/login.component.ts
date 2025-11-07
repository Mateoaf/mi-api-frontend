import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- 1. Importa esto para usar (ngModel)
import { AuthService } from '../../services/auth.service'; // <-- 2. Importa tu servicio

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- 3. Añade FormsModule
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  // 4. Variables para "enlazar" al formulario
  username = '';
  password = '';
  error = '';

  // 5. Inyecta el servicio
  constructor(private authService: AuthService) {}

  // 6. Método que se llama al pulsar el botón
  onSubmit(): void {
    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        // ¡Éxito!
        console.log("Login exitoso, token:", response.token);
        this.error = '';
        // (Aquí, en una app real, redirigirías a la home)
      },
      error: (err) => {
        // ¡Fallo!
        console.error("Error en el login", err);
        this.error = 'Usuario o contraseña incorrectos.';
      }
    });
  }
}