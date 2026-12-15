import { Component, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import { NotificacionesService } from '../shared/notificaciones.service';

@Component({
  selector: 'ns-notificaciones',
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Notificaciones"></ActionBar>
    <StackLayout class="pagina">
      <Label text="Token de Firebase (mantén presionado para copiar)" class="seccion" textWrap="true"></Label>
      <TextView [text]="servicio.token()" editable="false" class="campo"></TextView>
    </StackLayout>
  `,
})
export class NotificacionesComponent {
  readonly servicio = inject(NotificacionesService);
}
