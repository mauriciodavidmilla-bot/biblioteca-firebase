import { Injectable, signal } from '@angular/core';
import { firebase } from '@nativescript/firebase-core';
import '@nativescript/firebase-messaging';
import { mostrarToast } from './toast';

@Injectable({ providedIn: 'root' })
export class NotificacionesService {
  readonly token = signal('Obteniendo token...');

  async iniciar(): Promise<void> {
    try {
      await firebase().initializeApp();
      const mensajes = firebase().messaging();

      // Cada notificación que llega se muestra en un Toast
      mensajes.onMessage((mensaje) => {
        const titulo = mensaje.notification?.title ?? 'Notificación';
        const cuerpo = mensaje.notification?.body ?? '';
        mostrarToast(`${titulo}: ${cuerpo}`);
      });

      await mensajes.requestPermission();
      await mensajes.registerDeviceForRemoteMessages();
      const token = await mensajes.getToken();
      console.log('TOKEN FIREBASE:', token);
      this.token.set(token ?? 'No se recibió token');
    } catch (error) {
      console.error(error);
      this.token.set('Error de Firebase. Revisa google-services.json');
    }
  }
}
