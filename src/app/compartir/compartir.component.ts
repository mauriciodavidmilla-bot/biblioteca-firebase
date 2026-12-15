import { Component, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { ImageSource } from '@nativescript/core';
import { requestPermissions, takePicture } from '@nativescript/camera';
import { shareImage, shareText } from '@nativescript/social-share';
import { mostrarToast } from '../shared/toast';

@Component({
  selector: 'ns-compartir',
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Cámara y compartir"></ActionBar>
    <ScrollView>
      <StackLayout class="pagina">
        <TextField class="campo" [(ngModel)]="texto"></TextField>
        <Button text="Compartir texto" class="boton" (tap)="compartirTexto()"></Button>
        <Button text="Compartir imagen de la app" class="boton" (tap)="compartirLogo()"></Button>
        <Button text="Tomar foto" class="boton" (tap)="tomarFoto()"></Button>
        <Image *ngIf="foto()" [src]="foto()" height="260" stretch="aspectFit"></Image>
        <Button *ngIf="foto()" text="Compartir foto" class="boton" (tap)="compartirFoto()"></Button>
      </StackLayout>
    </ScrollView>
  `,
})
export class CompartirComponent {
  texto = 'Te recomiendo leer el Popol Vuh';
  readonly foto = signal<ImageSource | null>(null);

  compartirTexto(): void {
    shareText(this.texto, 'Recomendación');
  }

  compartirLogo(): void {
    shareImage(ImageSource.fromResourceSync('splash_logo'), { fileFormat: 'png' });
  }

  async tomarFoto(): Promise<void> {
    try {
      await requestPermissions();
      const asset = await takePicture({ width: 800, height: 800, keepAspectRatio: true });
      // La cámara entrega un ImageAsset; para compartir se necesita un ImageSource
      this.foto.set(await ImageSource.fromAsset(asset));
    } catch (error) {
      console.error(error);
      mostrarToast('No se tomó la foto');
    }
  }

  compartirFoto(): void {
    shareImage(this.foto()!, { caption: 'Mi foto' });
  }
}
