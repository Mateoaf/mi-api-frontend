import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core'; // Para inyectar servicios
import { AuthService } from '../services/auth.service';

// Esta es la nueva sintaxis de Interceptor "funcional"
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  
  // 1. Inyecta el servicio de autenticación
  const authService = inject(AuthService);
  // 2. Coge el token
  const token = authService.getToken();

  // 3. Si hay token...
  if (token) {
    // 4. Clona la petición y añádele la cabecera "Authorization"
    const clonedReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    // 5. Deja pasar la petición CLONADA
    return next(clonedReq);
  }
  
  // 6. Si no hay token, deja pasar la petición original
  return next(req);
};