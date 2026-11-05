// Genera el sitio publicable en dist/ a partir del repo y de datos/obras.js.
// Vercel lo corre en cada deploy (npm run build); también se puede correr local.
//
//   node herramientas/generar.mjs            → dist/ completo + qr/*.svg + qr/permalinks.csv
//   node herramientas/generar.mjs --lista-og → imprime "id<TAB>foto" para herramientas/og-jpg.ps1

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { renderFicha, render404, esTodo } from './ficha.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'dist');
const ARCHIVO_DATOS = path.join(RAIZ, 'datos', 'obras.js');

// Lo que no se publica (todo lo demás del repo se copia tal cual, para que las
// URLs existentes sigan funcionando).
const EXCLUIR = new Set(['.git', '.github', '.vercel', 'node_modules', 'dist', 'herramientas',
  'package.json', 'package-lock.json', 'vercel.json', '.gitignore', 'README.md']);

const QR_COLOR = '#0c0d14';
const ID_VALIDO = /^\d{4}-\d{2,3}$/;

function cargarDatos() {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(ARCHIVO_DATOS, 'utf8'), ctx, { filename: ARCHIVO_DATOS });
  if (!ctx.ARKA_DATOS) throw new Error('datos/obras.js no definió ARKA_DATOS');
  return ctx.ARKA_DATOS;
}

function validar(D) {
  const errores = [];
  const vistos = new Set();
  for (const o of D.obras) {
    if (!ID_VALIDO.test(o.id || '')) errores.push(`ID inválido "${o.id}" (formato AAMM-NN)`);
    if (vistos.has(o.id)) errores.push(`ID repetido "${o.id}"`);
    vistos.add(o.id);
    for (const t of o.tomas || []) {
      if (!fs.existsSync(path.join(RAIZ, 'uploads', t))) errores.push(`${o.id}: no existe uploads/${t}`);
    }
  }
  if (errores.length) throw new Error('Errores en datos/obras.js:\n  - ' + errores.join('\n  - '));
}

// Ancho y alto de una imagen WebP o JPEG leyendo su cabecera (evita saltos al cargar).
function medidasImagen(archivo) {
  try {
    const b = fs.readFileSync(archivo);
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const tipo = b.toString('ascii', 12, 16);
      if (tipo === 'VP8 ') return { ancho: b.readUInt16LE(26) & 0x3fff, alto: b.readUInt16LE(28) & 0x3fff };
      if (tipo === 'VP8L') { const v = b.readUInt32LE(21); return { ancho: (v & 0x3fff) + 1, alto: ((v >> 14) & 0x3fff) + 1 }; }
      if (tipo === 'VP8X') return { ancho: 1 + b.readUIntLE(24, 3), alto: 1 + b.readUIntLE(27, 3) };
    }
    if (b[0] === 0xff && b[1] === 0xd8) {
      // Recorre los segmentos hasta el SOF (baseline o progresivo), que trae alto y ancho.
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) return null;
        const marca = b[i + 1];
        if (marca >= 0xc0 && marca <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marca)) {
          return { alto: b.readUInt16BE(i + 5), ancho: b.readUInt16BE(i + 7) };
        }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch { /* sin medidas */ }
  return null;
}

const TIPOS = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png' };

// Para la vista previa de WhatsApp se prefiere og/<id>.jpg (1200×630); si no
// existe se usa la foto principal.
function imagenOg(D, id, foto) {
  const jpg = path.join(RAIZ, 'og', `${id}.jpg`);
  if (fs.existsSync(jpg)) return { url: `${D.sitio}/og/${id}.jpg`, tipo: 'image/jpeg', ancho: 1200, alto: 630 };
  if (!foto) return null;
  const m = medidasImagen(path.join(RAIZ, 'uploads', foto));
  return { url: `${D.sitio}/uploads/${foto}`, tipo: TIPOS[path.extname(foto).toLowerCase()] || null, ...(m || {}) };
}

function escribir(destino, contenido) {
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, contenido);
}

function listarTodos() {
  return fs.readFileSync(ARCHIVO_DATOS, 'utf8').split(/\r?\n/)
    .map((linea, i) => ({ linea: i + 1, texto: linea.trim() }))
    .filter((l) => l.texto.includes('TODO:') && !l.texto.startsWith('*') && !l.texto.startsWith('/*'));
}

async function main() {
  const D = cargarDatos();
  validar(D);

  if (process.argv.includes('--lista-og')) {
    console.log(`galeria\tportada-flow-state.webp`);
    for (const o of D.obras) if (o.tomas?.length) console.log(`${o.id}\t${o.tomas[0]}`);
    return;
  }

  // 1. Copia del sitio estático
  fs.rmSync(SALIDA, { recursive: true, force: true });
  fs.mkdirSync(SALIDA);
  for (const nombre of fs.readdirSync(RAIZ)) {
    if (EXCLUIR.has(nombre)) continue;
    fs.cpSync(path.join(RAIZ, nombre), path.join(SALIDA, nombre), { recursive: true });
  }

  // 2. Una ficha estática por obra: dist/p/<id>/index.html
  for (const o of D.obras) {
    const foto = o.tomas?.[0];
    const html = renderFicha(o, D, {
      imagenOg: imagenOg(D, o.id, foto),
      medidasPrincipal: foto ? medidasImagen(path.join(RAIZ, 'uploads', foto)) : null
    });
    escribir(path.join(SALIDA, 'p', o.id, 'index.html'), html);
  }
  escribir(path.join(SALIDA, '404.html'), render404(D));

  // 3. QR de respaldo (apuntan al permalink con ?src=qr) y tabla para el grabador NFC
  const filas = ['id,etiqueta,titulo,nfc,qr'];
  for (const o of D.obras) {
    const nfc = `${D.permalink}${o.id}?src=nfc`;
    const qr = `${D.permalink}${o.id}?src=qr`;
    const svg = await QRCode.toString(qr, { type: 'svg', errorCorrectionLevel: 'M', margin: 4, color: { dark: QR_COLOR, light: '#ffffff' } });
    escribir(path.join(RAIZ, 'qr', `${o.id}.svg`), svg);
    filas.push([o.id, o.etiqueta || '', `"${o.titulo.replace(/"/g, '""')}"`, nfc, qr].join(','));
  }
  escribir(path.join(RAIZ, 'qr', 'permalinks.csv'), filas.join('\n') + '\n');
  fs.cpSync(path.join(RAIZ, 'qr'), path.join(SALIDA, 'qr'), { recursive: true });

  // 4. Resumen
  console.log(`✓ ${D.obras.length} fichas en dist/p/, QR en qr/`);
  const todos = listarTodos();
  if (todos.length) {
    console.log(`\n${todos.length} línea(s) con TODO en datos/obras.js (se ven resaltadas en las fichas):`);
    for (const t of todos) console.log(`  datos/obras.js:${t.linea}  ${t.texto.length > 110 ? t.texto.slice(0, 109) + '…' : t.texto}`);
  }
  const conTodo = D.obras.filter((o) => Object.values(o).some(esTodo)).length;
  if (conTodo) console.log(`\n${conTodo} de ${D.obras.length} fichas aún muestran datos pendientes.`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
