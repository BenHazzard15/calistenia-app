# Calistenia 45

App de entrenamiento de calistenia de 45 minutos (días A, B y C en superseries), con calentamiento guiado, fotos reales de cada ejercicio, descanso con alarma, bloque final 3/7 y registro de cada serie.

## Descargar el APK

Cada vez que se sube un cambio a `main`, GitHub compila la app sola. El APK queda en **Releases** (columna derecha del repo) como `Calistenia45.apk`. Ábrelo desde el celular e instálalo (Android pedirá permitir instalar apps de esta fuente).

## Estructura

- `www/` — la app (HTML, CSS, JS, fotos). Funciona sin internet.
- `www/default-program.js` — rutina de ejemplo para instalaciones nuevas; `www/rehab-program.js` — rutina de recuperación de codo (generadas con `tools/build_program.py`).
- `tools/Instrucciones_para_tu_IA.md` y `tools/Plantilla_Rutina_Calistenia45.xlsx` — para que cualquier persona genere su rutina con una IA.
- `www/program.js` — lector de rutinas en Excel. En la app: Ajustes → Cargar rutina desde Excel.
- `.github/workflows/build-apk.yml` — compila el APK con Capacitor.
- `ci/debug.keystore` — firma fija para que cada versión se instale encima de la anterior sin perder datos.

Fotos de ejercicios: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (dominio público).
