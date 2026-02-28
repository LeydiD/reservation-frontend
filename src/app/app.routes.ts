import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./containers/reservas-list/reservas-list.component').then(
        (m) => m.ReservasListComponent
      ),
  },
  {
    path: 'reservas/nueva',
    loadComponent: () =>
      import('./containers/reserva-form/reserva-form.component').then(
        (m) => m.ReservaFormComponent
      ),
  },
];
