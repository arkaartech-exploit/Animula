# Genera og/<id>.jpg (1200x630) para la vista previa al compartir por WhatsApp,
# que no siempre muestra imágenes WebP. Coloca la foto principal completa, sin
# recortar, sobre el fondo crema de la galería.
#
# Uso (Windows, desde la raíz del repo):
#   powershell -File herramientas\og-jpg.ps1                 → todas las obras y la galería
#   powershell -File herramientas\og-jpg.ps1 -Ids 2611-08    → solo las obras indicadas
# Requiere Node (para leer datos/obras.js) y el decodificador WebP de Windows.
# Es opcional: si falta og/<id>.jpg, la ficha usa la foto principal.

param([string[]]$Ids)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationCore, WindowsBase

$raiz = Split-Path -Parent $PSScriptRoot
$salida = Join-Path $raiz 'og'
New-Item -ItemType Directory -Force $salida | Out-Null

$W = 1200; $H = 630; $margen = 40
$fondo = New-Object Windows.Media.SolidColorBrush ([Windows.Media.Color]::FromRgb(0xFB, 0xF3, 0xE3))

$lista = & node (Join-Path $raiz 'herramientas\generar.mjs') --lista-og
foreach ($linea in $lista) {
  $id, $foto = $linea -split "`t"
  if ($Ids -and ($Ids -notcontains $id)) { continue }
  $origen = Join-Path $raiz "uploads\$foto"
  $fs = [IO.File]::OpenRead($origen)
  try {
    $img = [Windows.Media.Imaging.BitmapDecoder]::Create($fs, 'None', 'OnLoad').Frames[0]
  } finally { $fs.Close() }

  $escala = [Math]::Min(($W - 2 * $margen) / $img.PixelWidth, ($H - 2 * $margen) / $img.PixelHeight)
  $anchoFoto = $img.PixelWidth * $escala; $altoFoto = $img.PixelHeight * $escala
  $rect = New-Object Windows.Rect ((($W - $anchoFoto) / 2), (($H - $altoFoto) / 2), $anchoFoto, $altoFoto)

  $visual = New-Object Windows.Media.DrawingVisual
  $dc = $visual.RenderOpen()
  $dc.DrawRectangle($fondo, $null, (New-Object Windows.Rect (0, 0, $W, $H)))
  $dc.DrawImage($img, $rect)
  $dc.Close()

  $bmp = New-Object Windows.Media.Imaging.RenderTargetBitmap ($W, $H, 96, 96, [Windows.Media.PixelFormats]::Pbgra32)
  $bmp.Render($visual)
  $enc = New-Object Windows.Media.Imaging.JpegBitmapEncoder
  $enc.QualityLevel = 85
  $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($bmp))
  $destino = Join-Path $salida "$id.jpg"
  $out = [IO.File]::Create($destino)
  try { $enc.Save($out) } finally { $out.Close() }
  '{0,-8} {1,6:N0} KB  <- {2}' -f $id, ((Get-Item $destino).Length / 1KB), $foto
}
