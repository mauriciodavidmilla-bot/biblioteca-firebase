import { Component, inject, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { PageRouterOutlet } from '@nativescript/angular';
import { NotificacionesService } from './shared/notificaciones.service';

@Component({
  selector: 'ns-app',
  template: '<page-router-outlet></page-router-outlet>',
  imports: [PageRouterOutlet],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppComponent implements OnInit {
  private notificaciones = inject(NotificacionesService);

  ngOnInit(): void {
    this.notificaciones.iniciar();
  }
}
