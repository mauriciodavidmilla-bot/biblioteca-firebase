# Biblioteca con Firebase y capacidades nativas (NativeScript + Angular)

## Configurar las claves
1. Firebase: crea un proyecto, agrega una app Android con el paquete `org.ejemplo.bibliotecafirebase`
   y guarda `google-services.json` en `App_Resources/Android/`.
2. Google Maps: activa "Maps SDK for Android", crea una API Key y pégala en
   `App_Resources/Android/src/main/res/values/google_maps.xml`.

## Ejecutar
    npm install
    ns run android

## Pruebas unitarias
Requiere Google Chrome.

    npm test

El reporte JUnit queda en `test-results/resultados.xml`.

## Búsqueda (opcional)
Inicia el servidor (`cd server && npm install && npm start`), ejecuta `ngrok http 3000`
y pega la URL en `src/app/shared/config.ts`.

## Dónde está cada requisito
| # | Requisito | Archivo |
|---|-----------|---------|
| 1 | Token de Firebase | src/app/shared/notificaciones.service.ts, src/app/notificaciones |
| 2 | Toast con notificaciones entrantes | src/app/shared/notificaciones.service.ts |
| 3 | Compartir texto | src/app/compartir |
| 4 | Compartir imagen | src/app/compartir |
| 5 | Cámara | src/app/compartir |
| 6 | Compartir la foto | src/app/compartir |
| 7 | Google Maps con clave propia | src/app/mapa, values/google_maps.xml |
| 8 | Marker | src/app/mapa/mapa.component.ts |
| 9 | Pruebas Jasmine del reducer | tests/libros.reducers.spec.ts |
| 10 | Karma JUnit Reporter | karma.conf.js |
