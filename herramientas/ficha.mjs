// Maquetación de la ficha por obra (p/<id>/index.html) y de la página 404.
// Todo se genera como HTML estático: las vistas previas de WhatsApp e Instagram
// leen los metadatos sin ejecutar JavaScript, y la ficha se ve completa aunque
// el script final no cargue.

const ESTADOS = { disponible: 'Disponible', vendida: 'Vendida', donada: 'Donada a Arka', 'no-disponible': 'No disponible', 'en-exposicion': 'En exposición' };
const PUNTOS = { disponible: '#0E7A4F', vendida: '#7C1F2E', donada: '#C87A1E', 'no-disponible': '#7E8BB5', 'en-exposicion': '#C87A1E' };
// Lista de la galería según el estado; lo que no está aquí sigue a la venta (igual que en index.html).
const LISTAS = { vendida: 'vendidas', donada: 'no-disponibles', 'no-disponible': 'no-disponibles' };

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const vacio = (v) => v === undefined || v === null || String(v).trim() === '';
export const esTodo = (v) => typeof v === 'string' && v.trim().startsWith('TODO');

// Valor visible: los TODO se resaltan para que se noten en la revisión.
const valor = (v) => esTodo(v) ? `<span class="todo">${esc(v)}</span>` : esc(v);

const recortar = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';

const ESTILOS = `
  :root { --fondo:#FBF3E3; --tinta:#1E3FAE; --acento:#C87A1E; --suave:rgba(30,63,174,0.62); --linea:rgba(30,63,174,0.12); }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body { margin:0; background:var(--fondo); color:var(--tinta); font-family:'Cormorant Garamond', Georgia, serif; text-wrap:pretty; -webkit-font-smoothing:antialiased; }
  a { color:var(--tinta); text-decoration:none; }
  a:hover { color:var(--acento); }
  ::selection { background:rgba(200,122,30,0.22); }
  :focus-visible { outline:2px solid var(--acento); outline-offset:3px; }
  .pagina { width:100%; max-width:980px; margin:0 auto; padding:0 24px 64px; }
  .barra { position:sticky; top:0; z-index:2; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:16px 0; background:linear-gradient(var(--fondo) 72%, rgba(251,243,227,0)); }
  .pill { display:inline-flex; align-items:center; gap:11px; min-height:44px; padding:10px 20px 10px 16px; border:1px solid rgba(30,63,174,0.3); border-radius:999px; font-size:13px; letter-spacing:0.2em; text-transform:uppercase; transition:border-color 300ms ease, background 300ms ease; }
  .pill:hover { border-color:var(--acento); background:rgba(200,122,30,0.10); color:var(--tinta); }
  .codigo { font-size:12px; letter-spacing:0.26em; text-transform:uppercase; color:rgba(30,63,174,0.6); text-align:right; }
  .rejilla { display:grid; grid-template-columns:minmax(0,1fr); gap:36px; padding-top:4px; }
  @media (min-width:800px) { .rejilla { grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:48px; align-items:start; } .visual { position:sticky; top:84px; } }
  .principal { display:block; width:100%; height:auto; max-height:72vh; object-fit:contain; border-radius:20px; background:rgba(30,63,174,0.06); box-shadow:0 20px 50px rgba(30,63,174,0.14); }
  .tomas { display:flex; gap:10px; overflow-x:auto; padding:14px 2px 8px; scroll-snap-type:x mandatory; scrollbar-width:none; }
  .tomas::-webkit-scrollbar { display:none; }
  .toma { flex:none; width:64px; height:64px; border-radius:50%; border:2px solid rgba(30,63,174,0.15); background-size:cover; background-position:center; scroll-snap-align:start; transition:transform 260ms ease, border-color 260ms ease; }
  .toma:hover { transform:scale(1.06); }
  .toma[aria-current="true"] { border-color:var(--acento); }
  h1 { margin:0 0 10px; font-weight:400; font-size:clamp(26px,7vw,38px); line-height:1.22; letter-spacing:0.22em; text-transform:uppercase; overflow-wrap:anywhere; }
  .artista { margin:0 0 6px; font-size:14px; letter-spacing:0.3em; text-transform:uppercase; color:rgba(30,63,174,0.7); }
  .estado { display:flex; align-items:center; gap:10px; margin:0 0 28px; font-size:14px; letter-spacing:0.22em; text-transform:uppercase; color:rgba(30,63,174,0.66); }
  .punto { display:block; flex:none; width:9px; height:9px; border-radius:50%; }
  .poema { margin:0 0 32px; max-width:44ch; font-size:20px; line-height:1.68; font-style:italic; font-weight:300; color:rgba(30,63,174,0.9); }
  .relato { margin:0 0 32px; max-width:46ch; }
  .relato h2, .serie summary { display:flex; align-items:center; gap:10px; margin:0 0 14px; font-weight:400; font-size:13px; letter-spacing:0.24em; text-transform:uppercase; color:rgba(30,63,174,0.7); }
  .relato p, .serie p { margin:0 0 14px; font-size:18px; line-height:1.65; color:rgba(30,63,174,0.85); }
  .serie { margin:0 0 32px; border-top:1px solid var(--linea); border-bottom:1px solid var(--linea); }
  .serie summary { margin:0; min-height:48px; cursor:pointer; list-style:none; justify-content:space-between; }
  .serie summary::-webkit-details-marker { display:none; }
  .serie summary::after { content:'+'; font-size:20px; letter-spacing:0; color:var(--acento); }
  .serie[open] summary::after { content:'−'; }
  .serie > div { padding:4px 0 6px; max-width:46ch; }
  .pares { display:flex; flex-direction:column; gap:12px; margin:0 0 32px; }
  .par { display:grid; grid-template-columns:minmax(92px, 124px) 1fr; gap:16px; align-items:baseline; padding-bottom:11px; border-bottom:1px solid var(--linea); margin:0; }
  .par dt { font-size:12px; letter-spacing:0.22em; text-transform:uppercase; color:rgba(30,63,174,0.55); }
  .par dd { margin:0; font-size:18px; line-height:1.5; }
  .wa { display:inline-flex; align-items:center; gap:12px; min-height:48px; padding:14px 28px; border-radius:999px; background:var(--tinta); color:var(--fondo); font-size:14px; letter-spacing:0.2em; text-transform:uppercase; transition:background 320ms ease; }
  .wa:hover { background:#16308a; color:var(--fondo); }
  .bloque { margin-top:36px; padding:26px 22px; border-radius:24px; border:1px solid rgba(30,63,174,0.18); background:rgba(255,255,255,0.45); }
  .bloque h2 { display:flex; align-items:center; gap:10px; margin:0 0 18px; font-weight:400; font-size:14px; letter-spacing:0.26em; text-transform:uppercase; }
  .bloque h3 { margin:26px 0 10px; font-weight:400; font-size:13px; letter-spacing:0.24em; text-transform:uppercase; color:rgba(30,63,174,0.7); }
  .bloque p { margin:0; font-size:17px; line-height:1.62; color:rgba(30,63,174,0.85); }
  .historial { list-style:none; margin:0; padding:0 0 0 18px; border-left:1px solid rgba(30,63,174,0.25); display:flex; flex-direction:column; gap:16px; }
  .historial li { position:relative; font-size:17px; line-height:1.5; }
  .historial li::before { content:''; position:absolute; left:-23px; top:9px; width:9px; height:9px; border-radius:50%; background:var(--acento); }
  .historial .cuando { display:block; font-size:12px; letter-spacing:0.2em; text-transform:uppercase; color:rgba(30,63,174,0.6); }
  .historial .que { display:block; letter-spacing:0.12em; text-transform:uppercase; font-size:15px; }
  .historial .detalle { display:block; color:rgba(30,63,174,0.78); }
  .nota { margin-top:18px !important; font-style:italic; color:rgba(30,63,174,0.7) !important; }
  .todo { font-style:italic; color:#8a4b00; background:rgba(200,122,30,0.12); border:1px dashed rgba(200,122,30,0.7); border-radius:6px; padding:0 6px; -webkit-box-decoration-break:clone; box-decoration-break:clone; }
  .pie { margin-top:56px; display:flex; flex-direction:column; align-items:center; gap:22px; text-align:center; }
  .pie p { margin:0; font-size:13px; letter-spacing:0.3em; text-transform:uppercase; color:rgba(30,63,174,0.65); }
  .vacio { padding:18vh 0 0; text-align:center; }
  .vacio h1 { margin-bottom:18px; }
  .vacio p { margin:0 auto 32px; max-width:36ch; font-size:19px; line-height:1.6; color:rgba(30,63,174,0.8); }
`;

const FUENTES = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap" rel="stylesheet">`;

const FLECHA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>';
const GLOBO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>';
const PUNTO_ACENTO = '<span class="punto" aria-hidden="true" style="background:#C87A1E"></span>';

// Lee ?src=nfc|qr, lo guarda en la sesión, lo quita de la barra (para que no
// viaje si alguien copia el enlace) y lo añade al mensaje de WhatsApp.
// También cambia la imagen principal al tocar una toma.
const SCRIPT = `(function () {
  var CLAVE = 'arka_src', validos = { nfc: 'NFC', qr: 'QR' };
  var params = new URLSearchParams(location.search), src = params.get('src');
  if (src) src = src.toLowerCase();
  try { if (validos[src]) sessionStorage.setItem(CLAVE, src); else src = sessionStorage.getItem(CLAVE); } catch (e) { if (!validos[src]) src = null; }
  if (params.has('src') && history.replaceState) {
    params.delete('src');
    var q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
  }
  var wa = document.getElementById('wa');
  if (wa && validos[src]) wa.href = wa.getAttribute('data-base') + encodeURIComponent(' (vía ' + validos[src] + ')');
  var principal = document.getElementById('principal');
  document.querySelectorAll('.toma').forEach(function (t) {
    t.addEventListener('click', function (ev) {
      ev.preventDefault();
      principal.src = t.getAttribute('href');
      principal.alt = t.getAttribute('data-alt');
      document.querySelectorAll('.toma').forEach(function (o) { o.setAttribute('aria-current', o === t ? 'true' : 'false'); });
    });
  });
})();`;

function cabecera({ titulo, descripcion, url, imagen }) {
  const img = imagen ? `
<meta property="og:image" content="${esc(imagen.url)}">${imagen.tipo ? `
<meta property="og:image:type" content="${imagen.tipo}">` : ''}${imagen.ancho ? `
<meta property="og:image:width" content="${imagen.ancho}">
<meta property="og:image:height" content="${imagen.alto}">` : ''}
<meta property="og:image:alt" content="${esc(imagen.alt)}">
<meta name="twitter:image" content="${esc(imagen.url)}">` : '';
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Arka Artech">
<meta property="og:locale" content="es_MX">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${esc(url)}">${img}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(titulo)}">
<meta name="twitter:description" content="${esc(descripcion)}">
<meta name="theme-color" content="#FBF3E3">`;
}

/**
 * @param {object} obra   Entrada de ARKA_DATOS.obras
 * @param {object} D      ARKA_DATOS completo
 * @param {object} extra  { imagenOg: {url,tipo,ancho,alto}, medidasPrincipal: {ancho,alto} | null }
 */
export function renderFicha(obra, D, extra = {}) {
  const permalink = D.permalink + obra.id;
  const estado = ESTADOS[obra.estado] || obra.estado;
  const disponible = !LISTAS[obra.estado];
  // Regresa a la lista de la galería donde está esta obra.
  const lista = `/#${LISTAS[obra.estado] || 'disponibles'}`;
  const tomas = obra.tomas || [];
  const altBase = `${obra.titulo} — ${D.artista}`;

  const relato = (obra.relato || []).filter((p) => !vacio(p));
  // Una obra puede declarar otra serie, o '' si no pertenece a ninguna; si no lo dice, es de la serie del sitio.
  // El texto de la serie (textos.serie) solo se muestra en las obras de la serie del sitio.
  const serieObra = obra.serie === undefined ? D.serie : obra.serie;
  const serie = serieObra === D.serie ? (D.textos.serie || []).filter((p) => !vacio(p)) : [];

  // La descripción para compartir omite los datos pendientes (TODO).
  const datosFicha = [obra.tecnica, obra.medidas].filter((v) => !vacio(v) && !esTodo(v)).join(' · ');
  const texto = obra.poema || relato[0] || (vacio(serieObra) ? `Obra de ${D.artista}.` : `Serie ${serieObra} de ${D.artista}.`);
  const descripcion = recortar([datosFicha && `${datosFicha}.`, texto].filter(Boolean).join(' '), 200);
  const titulo = `${obra.titulo} — ${D.artista} · Ficha ${obra.id}`;

  const pares = [
    ['Técnica y soporte', obra.tecnica],
    ['Medidas', obra.medidas],
    ['Año', obra.anio],
    ['Serie', serieObra],
    ['Pieza', obra.pieza],
    ['Firma', obra.firma],
    ['Estado', estado],
    !disponible ? null : ['Precio', vacio(obra.precio) ? 'Precio a consultar' : obra.precio]
  ].filter((p) => p && !vacio(p[1]));

  const memoria = [
    ['Identificador', obra.id],
    ['Código en sala', obra.etiqueta],
    ['Emisor', D.emisor],
    ['Emisión', obra.emision]
  ].filter((p) => !vacio(p[1]));

  const historial = (obra.historial || []).filter((h) => !vacio(h.evento));

  const mensaje = `Hola, me interesa la obra ${obra.id} · ${obra.titulo}`;
  const waBase = `https://wa.me/${encodeURIComponent(D.whatsapp)}?text=${encodeURIComponent(mensaje)}`;

  const dims = extra.medidasPrincipal ? ` width="${extra.medidasPrincipal.ancho}" height="${extra.medidasPrincipal.alto}"` : '';

  const imagenOg = extra.imagenOg ? { ...extra.imagenOg, alt: altBase } : null;

  return `<!DOCTYPE html>
<html lang="es">
<head>
${cabecera({ titulo, descripcion, url: permalink, imagen: imagenOg })}
${FUENTES}
<style>${ESTILOS}</style>
</head>
<body>
<div class="pagina">

  <nav class="barra" aria-label="Navegación">
    <a class="pill" href="${lista}">${FLECHA}<span>Colección</span></a>
    <span class="codigo">${esc(obra.etiqueta || '')}${obra.etiqueta ? ' · ' : ''}${esc(obra.id)}</span>
  </nav>

  <main class="rejilla">
    <div class="visual">
      ${tomas.length
        ? `<img id="principal" class="principal" src="/uploads/${esc(tomas[0])}" alt="${esc(altBase)}"${dims} fetchpriority="high">`
        : `<div class="principal" style="display:grid; place-items:center; aspect-ratio:4/5; font-size:13px; letter-spacing:0.24em; text-transform:uppercase; color:rgba(30,63,174,0.6)">Fotografía pendiente</div>`}
      ${tomas.length > 1 ? `<div class="tomas" aria-label="Tomas de la obra">
        ${tomas.map((t, n) => `<a class="toma" href="/uploads/${esc(t)}" data-alt="${esc(`${altBase}, toma ${n + 1}`)}" aria-label="Toma ${n + 1}" aria-current="${n === 0}" style="background-image:url('/uploads/${esc(t)}')"></a>`).join('\n        ')}
      </div>` : ''}
    </div>

    <div>
      <p class="artista">${esc(D.artista)}</p>
      <h1>${esc(obra.titulo)}</h1>
      <p class="estado"><span class="punto" aria-hidden="true" style="background:${PUNTOS[obra.estado] || '#C87A1E'}"></span><span>${esc(estado)}</span></p>

      ${vacio(obra.poema) ? '' : `<p class="poema">${valor(obra.poema)}</p>`}

      ${relato.length ? `<section class="relato" aria-labelledby="relato">
        <h2 id="relato">${PUNTO_ACENTO}En palabras de ${esc(D.artista)}</h2>
        ${relato.map((p) => `<p>${valor(p)}</p>`).join('\n        ')}
      </section>` : ''}

      ${serie.length ? `<details class="serie">
        <summary><span>Sobre ${esc(D.serie)}</span></summary>
        <div>
          ${serie.map((p) => `<p>${valor(p)}</p>`).join('\n          ')}
        </div>
      </details>` : ''}

      <dl class="pares">
        ${pares.map(([k, v]) => `<div class="par"><dt>${esc(k)}</dt><dd>${valor(v)}</dd></div>`).join('\n        ')}
      </dl>

      ${disponible ? `<a id="wa" class="wa" href="${esc(waBase)}" data-base="${esc(waBase)}" target="_blank" rel="noopener">${GLOBO}<span>Consultar por WhatsApp</span></a>` : ''}

      <section class="bloque" aria-labelledby="memoria">
        <h2 id="memoria">${PUNTO_ACENTO}Memoria de la pieza</h2>
        <dl class="pares" style="margin-bottom:6px">
          ${memoria.map(([k, v]) => `<div class="par"><dt>${esc(k)}</dt><dd>${valor(v)}</dd></div>`).join('\n          ')}
        </dl>
        ${historial.length ? `<h3>Historial</h3>
        <ol class="historial">
          ${historial.map((h) => `<li><span class="cuando">${vacio(h.fecha) ? '—' : valor(h.fecha)}</span><span class="que">${valor(h.evento)}</span>${vacio(h.detalle) ? '' : `<span class="detalle">${valor(h.detalle)}</span>`}</li>`).join('\n          ')}
        </ol>` : ''}
        <p class="nota">Esta ficha se abre al acercar tu teléfono a la pieza. Sin apps.</p>
      </section>

      <section class="bloque" aria-labelledby="certificado">
        <h2 id="certificado">${PUNTO_ACENTO}Declaración del certificado</h2>
        <p>${valor(D.textos.declaracion)}</p>
        <h3>Cambio de propietario</h3>
        <p>${valor(D.textos.cambioPropietario)}</p>
      </section>

      <section class="bloque" aria-labelledby="verificar">
        <h2 id="verificar">${PUNTO_ACENTO}Cómo verificar esta ficha</h2>
        <p>Una ficha auténtica de ${esc(D.emisor)} siempre vive bajo <strong>arkartech.com</strong>. Revisa que el dominio en la barra de tu navegador sea arkartech.com o termine en .arkartech.com, y que el identificador <strong>${esc(obra.id)}</strong> coincida con el de la cédula de la obra. Si el chip o el QR te llevan a otro dominio, la ficha no es auténtica.</p>
        <p class="nota">Dirección permanente: ${esc(permalink.replace(/^https:\/\//, ''))}</p>
      </section>
    </div>
  </main>

  <footer class="pie">
    <a class="pill" href="/#disponibles">${FLECHA}<span>Ver obras disponibles</span></a>
    <p>${esc(D.emisor)} · Morelia</p>
  </footer>

</div>
<script>${SCRIPT}</script>
</body>
</html>
`;
}

export function render404(D) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ficha no encontrada — ${esc(D.artista)}</title>
<meta name="robots" content="noindex">
${FUENTES}
<style>${ESTILOS}</style>
</head>
<body>
<div class="pagina vacio">
  <h1>Ficha no encontrada</h1>
  <p>No encontramos esta dirección. Revisa el identificador de la cédula o vuelve a la colección.</p>
  <a class="pill" href="/#coleccion">${FLECHA}<span>Colección</span></a>
</div>
</body>
</html>
`;
}
