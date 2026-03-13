import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/user-identity/user-identity.component').then(
        (m) => m.UserIdentityComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];
