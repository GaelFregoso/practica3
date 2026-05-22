import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'juego-nuevo',
    loadComponent: () => import('./pages/juego-nuevo/juego-nuevo.page').then( m => m.JuegoNuevoPage)
  },
  {
    path: 'editar-juego/:id',
    loadComponent: () => import('./pages/editar-juego/editar-juego.page').then( m => m.EditarJuegoPage)
  },
];
