import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthLoginUserService } from '../service/auth-login-user.service';

export const LoginGuard: CanActivateFn = (route, state) => {
  const authServicio = inject(AuthLoginUserService);
  const router = inject(Router)

  if (authServicio.sesionIniciada()) {
    return true;
  } else {
    localStorage.setItem('redirectUrl', state.url)
    return router.parseUrl('/login')
  }
};
