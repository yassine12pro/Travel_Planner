import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { TokenStorageService } from '../services/token-storage.service';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenService = inject(TokenStorageService);
  const authHeader = tokenService.getAuthHeader();

  if (authHeader) {
    const cloned = req.clone({
      setHeaders: { Authorization: authHeader }
    });
    return next(cloned);
  }

  return next(req);
};

