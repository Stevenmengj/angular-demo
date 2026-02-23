// loading.interceptor.ts
import { HttpInterceptorFn, HttpContextToken } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoadingService } from '../service/loading/loading';
import { finalize } from 'rxjs/operators';

export const SHOW_LOADING = new HttpContextToken<boolean>(() => false);

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loadingService = inject(LoadingService);

  const showLoading = req.context.get(SHOW_LOADING);

  if (showLoading) {
    loadingService.show();
  }

  return next(req).pipe(
    finalize(() => {
      if (showLoading) {
        loadingService.hide();
      }
    })
  );
};