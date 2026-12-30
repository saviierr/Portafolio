/**
 * «Savier» caligráfico, dibujado para este portafolio.
 * Cada trazo es la línea por donde pasa la pluma. El grosor sale de la dirección:
 * fina al subir, gruesa al bajar. Coordenadas derechas; la inclinación se aplica después.
 */
const TRAZOS = [
  // S: entra desde abajo, da la vuelta arriba y baja gruesa hasta el gran adorno inferior
  { fuerza: 1, d: 'M -175 -40 C -90 10 20 -110 66 -225 C 92 -300 38 -322 12 -262 C -18 -188 92 -150 84 -62 C 76 26 -60 74 -170 44 C -290 10 -270 -120 -165 -112 C -60 -104 10 96 230 128 C 420 154 560 58 690 82 C 800 104 778 196 690 176 C 610 156 640 60 760 40' },
  { fuerza: 1, d: 'M 208 -84 C 186 -112 140 -98 126 -48 C 114 2 142 12 164 -6 C 188 -26 202 -62 211 -98 C 206 -62 194 -20 202 -4 C 212 10 238 -14 256 -50 C 266 -76 274 -100 285 -98 C 300 -92 284 -34 294 -6 C 302 10 334 -20 344 -62 C 350 -88 344 -104 336 -98 C 328 -86 354 -74 380 -86 C 390 -90 394 -96 397 -99 C 392 -62 380 -20 389 -4 C 399 10 426 -14 446 -44 C 474 -56 504 -74 496 -96 C 487 -112 458 -96 450 -50 C 444 -4 466 10 492 -6 C 516 -20 532 -50 548 -80 C 554 -94 558 -106 565 -108 C 568 -92 582 -92 595 -96 C 606 -90 592 -46 592 -24 C 592 6 622 4 652 -26 C 750 -120 800 -270 670 -330 C 520 -396 260 -400 90 -352 C -70 -306 -190 -230 -150 -170 C -120 -126 -50 -170 -40 -240' },
  { fuerza: 0.9, d: 'M 391 -152 C 391 -149 390 -146 389 -142' },
];
const INCLINACION = 0.5;

export function prepararFirma() {
  const ruta = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const puntos = [];
  for (const { d, fuerza } of TRAZOS) {
    ruta.setAttribute('d', d);
    const largo = ruta.getTotalLength();
    const n = Math.max(6, Math.ceil(largo / 3));
    const tramo = [];
    for (let i = 0; i <= n; i++) {
      const p = ruta.getPointAtLength((largo * i) / n);
      tramo.push({ x: p.x - p.y * INCLINACION, y: p.y });
    }
    const bruto = tramo.map((p, i) => {
      const a = tramo[Math.max(0, i - 1)];
      const b = tramo[Math.min(n, i + 1)];
      const baja = Math.max(0, ((b.y - a.y) * 0.9 - (b.x - a.x) * 0.44) / (Math.hypot(b.x - a.x, b.y - a.y) || 1));
      const puntas = Math.min(1, (i + 2) / 14, (n - i + 2) / 14);
      return (2.2 + 12 * fuerza * baja ** 1.8) * (n < 12 ? 1.2 : puntas);
    });
    tramo.forEach((p, i) => {
      let suma = 0, cuantos = 0;
      for (let j = Math.max(0, i - 4); j <= Math.min(n, i + 4); j++) { suma += bruto[j]; cuantos++; }
      puntos.push({ ...p, g: suma / cuantos, nuevo: i === 0 });
    });
  }
  const xs = puntos.map((p) => p.x), ys = puntos.map((p) => p.y);
  return { puntos, x0: Math.min(...xs) - 8, x1: Math.max(...xs) + 8, y0: Math.min(...ys) - 8, y1: Math.max(...ys) + 8 };
}

/** Dibuja la firma centrada en el lienzo. */
export function dibujarFirma(canvas, firma, color) {
  const ancho = canvas.clientWidth, alto = canvas.clientHeight;
  const densidad = Math.min(devicePixelRatio || 1, 2);
  canvas.width = ancho * densidad;
  canvas.height = alto * densidad;
  const ctx = canvas.getContext('2d');
  const w = firma.x1 - firma.x0, h = firma.y1 - firma.y0;
  const escala = Math.min(ancho / w, alto / h) * 0.94;
  ctx.scale(densidad, densidad);
  ctx.translate(ancho / 2, alto / 2);
  ctx.scale(escala, escala);
  ctx.translate(-(firma.x0 + firma.x1) / 2, -(firma.y0 + firma.y1) / 2);
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 1; i < firma.puntos.length; i++) {
    const a = firma.puntos[i - 1], b = firma.puntos[i];
    if (b.nuevo) continue;
    ctx.lineWidth = Math.max(b.g, 0.9 / escala);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}
