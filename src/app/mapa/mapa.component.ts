import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { registerElement } from '@nativescript/angular';
import { MapReadyEvent, MapView } from '@nativescript/google-maps';

registerElement('MapView', () => MapView);

// Biblioteca Nacional de Guatemala
const LUGAR = { lat: 14.6411, lng: -90.5133 };

@Component({
  selector: 'ns-mapa',
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Mapa"></ActionBar>
    <GridLayout>
      <MapView [lat]="lugar.lat" [lng]="lugar.lng" zoom="16" (ready)="listo($any($event))"></MapView>
    </GridLayout>
  `,
})
export class MapaComponent {
  readonly lugar = LUGAR;

  listo(args: MapReadyEvent): void {
    args.map.addMarker({ ...LUGAR, title: 'Biblioteca Nacional', snippet: 'Zona 1' });
  }
}
