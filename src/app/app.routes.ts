import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', loadComponent: () => import('./inicio/inicio.component').then((m) => m.InicioComponent) },
  { path: 'buscar', loadComponent: () => import('./buscar/buscar.component').then((m) => m.BuscarComponent) },
  { path: 'favoritos', loadComponent: () => import('./favoritos/favoritos.component').then((m) => m.FavoritosComponent) },
  { path: 'ajustes', loadComponent: () => import('./ajustes/ajustes.component').then((m) => m.AjustesComponent) },
  { path: 'compartir', loadComponent: () => import('./compartir/compartir.component').then((m) => m.CompartirComponent) },
  { path: 'mapa', loadComponent: () => import('./mapa/mapa.component').then((m) => m.MapaComponent) },
  { path: 'notificaciones', loadComponent: () => import('./notificaciones/notificaciones.component').then((m) => m.NotificacionesComponent) },
];
