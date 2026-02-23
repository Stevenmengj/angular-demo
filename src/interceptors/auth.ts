import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  let authReq = req;

  const platform = inject(PLATFORM_ID);
  if (isPlatformBrowser(platform)) {
    const token = localStorage.getItem('auth_token');
      if (token) {
        authReq = req.clone({
          setHeaders: {
            'X-token': token
          }
        });
    }
  }

  return next(authReq).pipe(
    catchError(error => {
      if (error.status === 401) {
        if (isPlatformBrowser(platform)) {
          localStorage.removeItem('auth_token');
        }
        router.navigate(['/home']);
        console.error('未授权');
      }
      return throwError(() => error);
    })
  );
};