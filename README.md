# Galería de Anímula — animula.arkartech.com

Galería de la Serie I «Flow State» de Anímula, con una **ficha permanente por obra** emitida por Arka Artech. Cada pieza lleva un chip NFC y un QR de respaldo que abren su ficha.

## Permalinks

La dirección permanente de cada obra es:

```
https://arkartech.com/p/<id>
```

- `<id>` es el identificador canónico de Arka con formato `AAMM-NN`: año y mes de certificación más un consecutivo **global de Arka** (no por artista), por ejemplo `2611-01`. El código de sala (`FS-01`…) es solo una etiqueta de exposición.
- `arkartech.com/p/<id>` vive en el repo `Arka-Proyect`, que redirige (307, temporal) a `animula.arkartech.com/p/<id>`, donde está la ficha. Si mañana la ficha se muda, solo cambia esa redirección: los chips no se tocan.
- **Nunca cambies el `id` de una obra ya grabada en un chip.**
- El chip lleva `?src=nfc` y el QR `?src=qr`. La ficha guarda ese origen en la sesión y lo añade al mensaje de WhatsApp («(vía NFC)»), para medir si la gente llega tocando la pieza o escaneando el código.

## Cómo está hecho

| Archivo | Qué es |
|---|---|
| `datos/obras.js` | **Único archivo de datos**: obras, textos del certificado, número de WhatsApp. Todo dato pendiente empieza con `TODO:`. |
| `index.html` | La galería (plantilla de Claude Design). Lee las obras de `datos/obras.js`. |
| `herramientas/ficha.mjs` | Maquetación de la ficha por obra y del 404. |
| `herramientas/generar.mjs` | Arma `dist/`: copia el sitio, genera `p/<id>/index.html` por obra, los QR y la tabla `qr/permalinks.csv`. |
| `herramientas/og-jpg.ps1` | (Opcional, Windows) genera `og/<id>.jpg`, la imagen de vista previa para WhatsApp. |
| `qr/` | QR de respaldo en SVG (módulos `#0c0d14` sobre blanco) y `permalinks.csv` para el grabador NFC. |
| `og/` | Imágenes 1200×630 para compartir. |

Vercel corre `npm run build` en cada deploy y publica `dist/`. Las fichas son HTML estático con sus propios metadatos (título, descripción, Open Graph, Twitter, canonical), así que WhatsApp e Instagram muestran la obra correcta sin ejecutar JavaScript.

Las direcciones viejas siguen funcionando: la galería en `/`, `artista.html`, `uploads/…`, y los enlaces `/#FS-0X`, que ahora abren la ficha de esa obra.

## Dar de alta una obra

1. Sube las fotos a `uploads/` (WebP, nombre en minúsculas con guiones). La primera de la lista será la principal.
2. En `datos/obras.js`, copia el bloque de una obra al final de `obras` y llénalo. El `id` es el siguiente consecutivo de Arka para el mes de certificación (pídelo al registro de Arka: el consecutivo es global entre artistas).
   El texto de la obra va en `poema` (cursiva) y la obra en palabras de la artista en `relato` (un elemento por párrafo); ambos son opcionales. El texto de la serie vive en `textos.serie` y se muestra plegado en todas las fichas.
3. (Opcional) Genera la imagen para compartir: `powershell -File herramientas\og-jpg.ps1 -Ids <id>` y sube `og/<id>.jpg`. Sin ella se usa la foto principal.
4. Haz commit en una rama. El preview de Vercel mostrará `/p/<id>`; el log del build lista los `TODO:` pendientes.
5. En `Arka-Proyect/Arkartech homepage estructura/vercel.json`, agrega la redirección `/p/<id>` → `https://animula.arkartech.com/p/<id>` (copia una línea existente).
6. Tras publicar en producción: graba el chip con la URL `?src=nfc` y manda a imprimir `qr/<id>.svg` para la cédula. Ambas están en `qr/permalinks.csv`.

## Otro artista

Se reutiliza todo: `herramientas/`, `package.json`, `vercel.json` y el esquema de `datos/obras.js`. Para un artista nuevo se crea su repo y subdominio (como este), se copian esas piezas, se ajustan en `datos/obras.js` los campos `artista`, `serie`, `sitio` y `whatsapp`, y se agregan sus redirecciones `/p/<id>` en `Arka-Proyect`. Los `id` siguen el consecutivo global de Arka, así que nunca chocan con los de Anímula.

## Probar en local

```
npm install
npm run build
python -m http.server 8765 --directory dist
```

Abre `http://localhost:8765/p/2611-01?src=nfc`.
