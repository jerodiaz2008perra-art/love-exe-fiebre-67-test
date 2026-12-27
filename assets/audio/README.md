# Audio de LOVE.exe // FIEBRE 67

El motor admite OGG Vorbis externos y conserva los tonos generados por Web Audio como respaldo. El manifiesto de catálogo está en `assets/audio/manifest.json`; cada pista declarada lleva estado `pending` hasta que exista un archivo real.

## Incorporar audio

- Música: copia el OGG exactamente en la ruta `path` de `music`.
- Ambientes: copia el OGG en la ruta `path` de `ambience`; deben ser bucles limpios y se mezclan aparte de la música.
- Efectos: copia el OGG en la ruta `path` de `sfx`; se reproducen una vez.
- No crees archivos vacíos ni cambies la extensión de WAV/MP3 a OGG. Usa OGG Vorbis real, música estéreo a 44,1 o 48 kHz y efectos mono o estéreo según el sonido.
- Al incorporar una pista, cambia su estado de `pending` a `available` y confirma que la ruta del manifiesto coincide con el archivo.

La selección de música y ambientes por capítulo y final también está en el manifiesto. Al abrir el juego con un servidor local se carga ese JSON; al abrir `index.html` directamente, el navegador puede bloquear `fetch` de JSON local y el motor usa la tabla de escenas de respaldo incluida en `scripts/audio.js`. Las rutas de audio son relativas a `index.html` en ambos casos.

## Controles y respaldo

La primera acción válida del usuario desbloquea `AudioContext` y el audio HTML. Configuración guarda volumen general, música, SFX y silencio en `localStorage`. Si falta o no puede decodificarse una pista musical, se registra un aviso en consola y continúa la melodía procedural existente; los SFX conservan sus equivalentes procedurales. Un ambiente faltante queda sin reproducir y no detiene la historia.

Prueba en un navegador: menú y desbloqueo por clic, empezar/continuar, cambios de capítulo, celos altos, colapso y regreso, cada final, panel de guardado, galería, diálogo, silencio y niveles de volumen. Antes de aprobar la mezcla, verifica que cambiar escenas no duplique la música ni el ambiente y que falten archivos OGG de forma segura.
