// auth.guard.ts
import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const platform = inject(PLATFORM_ID)

  // 檢查登入（用你的 token 邏輯）
  if (isPlatformBrowser(platform)) {
    const isLoggedIn = localStorage.getItem('auth_token');  // 或 authService.user() !== null

    if (isLoggedIn) {
      return true;  // 允許進入路由
    } else {
      // 不允許：跳轉登入頁（可帶 returnUrl）
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }
  } else {
    return false
  }
};