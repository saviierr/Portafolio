import { entre } from '../hooks/useAlAvanzar';

/**
 * «Savier» en caligrafía ornamental, dibujado para este portafolio (no usa ninguna fuente).
 * Cada trazo es la línea por donde pasa la pluma, y se rellena como una cinta de ancho variable:
 * fina al subir, gruesa al bajar. Las letras se dibujan derechas y se inclinan después.
 */

// Coordenadas del nombre: línea base en 0, minúsculas de 100 de alto
const LETRAS = [
  { fuerza: 27, d: 'M -95 -106 C -60 -110 -16 -146 26 -206 C 56 -258 50 -308 16 -308 C -18 -308 -36 -266 -26 -224 C -12 -170 52 -150 52 -78 C 52 -22 8 6 -40 6' }, // S
  { fuerza: 22, d: 'M 138 -74 C 136 -96 122 -104 108 -100 C 84 -94 74 -64 74 -42 C 74 -14 84 0 99 0 C 119 0 134 -26 141 -56 M 144 -103 C 143 -72 142 -52 142 -28 C 142 -8 150 0 160 0 C 178 0 192 -26 202 -54' }, // a
  { fuerza: 22, d: 'M 202 -54 C 210 -80 218 -102 231 -102 C 244 -102 246 -86 246 -66 L 246 -34 C 246 -10 254 0 266 0 C 290 0 312 -44 311 -82 C 310 -104 294 -106 293 -93 C 292 -80 312 -76 332 -84' }, // v
  { fuerza: 22, d: 'M 332 -84 C 340 -88 344 -92 348 -98 M 351 -103 L 349 -28 C 349 -8 357 0 367 0 C 384 0 396 -20 406 -42' }, // i
  { fuerza: 22, d: 'M 406 -42 C 432 -50 456 -70 454 -88 C 452 -104 436 -104 426 -94 C 412 -80 406 -58 406 -40 C 406 -12 418 0 434 0 C 456 0 474 -26 486 -56' }, // e
  { fuerza: 22, d: 'M 486 -56 C 494 -78 498 -100 506 -113 C 514 -124 526 -114 520 -103 C 514 -92 534 -90 548 -96 M 552 -103 C 549 -76 545 -52 545 -28 C 545 -8 553 0 563 0 C 580 0 594 -16 606 -36' }, // r
];

/**
 * La composición, casi cuadrada para convivir con el texto. En cada adorno, `golpes` son los sitios donde la pluma aprieta: [lugar de 0 a 1, ancho, grosor].
 * `suelto: 'final'` deja que la punta se meza; los rojos están quietos porque el hilo de la página se une a ellos.
 */
const HOJA = {
  ancho: 900,
  alto: 800,
  nombre: { x: 200, y: 500, escala: 1.22 },
  estrella: { x: 636, y: 296, r: 38, arriba: 130, abajo: 48 },
  adornos: [
    { d: 'M 811 456 C 850 414 905 330 866 236 C 816 110 640 76 480 104 C 300 134 40 130 34 270 C 30 372 90 381 165 371', golpes: [[0.16, 0.07, 8], [0.74, 0.09, 13]], desde: 0.45, hasta: 0.8 },
    { d: 'M 158 507 C 80 512 24 540 28 600 C 36 690 190 690 270 630 C 380 550 560 560 690 620 C 800 670 880 640 868 570 C 850 510 760 530 770 600 C 780 664 840 700 900 700', golpes: [[0.1, 0.05, 11], [0.42, 0.09, 11], [0.76, 0.05, 10]], desde: 0.5, hasta: 0.9 },
    { tono: 'tinta', d: 'M 366 344 C 320 214 74 210 56 400 C 44 560 240 760 470 764 C 640 766 760 730 740 650 C 716 590 620 620 650 690 C 680 750 780 770 850 736', golpes: [[0.3, 0.09, 7], [0.72, 0.05, 5], [1, 0.012, 5]], suelto: 'final', desde: 0.62, hasta: 1 },
    { tono: 'tinta', d: 'M 796 350 C 880 160 770 34 596 34 C 480 34 390 70 356 130 C 340 176 384 196 412 164', golpes: [[0.3, 0.1, 6], [1, 0.015, 5]], suelto: 'final', desde: 0.6, hasta: 0.95 },
  ],
};

// Dónde se une el hilo de la página: llega al remate de arriba y sale por el de abajo
export const UNION = {
  entra: { x: 670.6, y: 102.1, angulo: 190 },
  sale: { x: 900, y: 700, angulo: 0 },
};
const COMPRIME = 0.8, INCLINA = 0.45;

const FINO = 2.5;
const suave = (t) => t * t * (3 - 2 * t);

/** Convierte una ruta en puntos con su grosor. */
function recorrer(ruta, { d, fuerza = 0, golpes, fino = FINO, ...resto }, paso, cambiar = ({ x, y }) => ({ x, y })) {
  ruta.setAttribute('d', d);
  const largo = ruta.getTotalLength();
  const n = Math.max(8, Math.ceil(largo / paso));
  const base = Array.from({ length: n + 1 }, (_, i) => ruta.getPointAtLength((largo * i) / n));
  const bruto = base.map((p, i) => {
    const a = base[Math.max(0, i - 1)], b = base[Math.min(n, i + 1)];
    const baja = Math.max(0, (b.y - a.y) / (Math.hypot(b.x - a.x, b.y - a.y) || 1));
    return (golpes ?? []).reduce((g, [lugar, ancho, grosor]) => g + grosor * Math.exp(-(((i / n - lugar) / ancho) ** 2)), fuerza * baja ** 2.4);
  });
  const puntos = base.map((p, i) => {
    let suma = 0, cuantos = 0;
    for (let j = Math.max(0, i - 4); j <= Math.min(n, i + 4); j++) { suma += bruto[j]; cuantos++; }
    return { ...cambiar(p), g: fino + suma / cuantos };
  });
  return { tono: 'rojo', ...resto, golpes, puntos };
}

/** Calcula una vez todos los trazos. */
export function prepararCaligrafia() {
  const hoja = HOJA;
  const { x, y, escala } = hoja.nombre;
  const ruta = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const inclinar = (p) => ({ x: x + (p.x * COMPRIME - p.y * INCLINA) * escala, y: y + p.y * escala });
  return {
    ...hoja,
    // Las letras van una tras otra; después se abren los adornos
    letras: LETRAS.flatMap(({ d, fuerza }, i) => d.split(/(?=M)/).map((parte, k, todas) => {
      const turno = i + k / todas.length;
      return recorrer(ruta, { d: parte, fuerza: fuerza * (escala / 1.55) ** 0.7, desde: turno * 0.085, hasta: (turno + 1.15 / todas.length) * 0.085 }, 2, inclinar);
    })),
    adornos: hoja.adornos.map((t) => recorrer(ruta, t, 7)),
  };
}

const HALO = 11;

/** Rellena un trazo como una cinta, hasta `avance`. `mecer` desplaza cada punto. */
function cinta(ctx, { puntos, golpes }, avance, minimo, { mecer, halo } = {}) {
  // El halo solo rodea las partes gruesas: así no corta los trazos que salen de la letra
  const grosor = (i) => (halo ? (puntos[i].g > 9 ? puntos[i].g + HALO : 0) : Math.max(minimo, puntos[i].g));
  const n = Math.floor((puntos.length - 1) * avance);
  if (n < 2) return;
  const p = mecer ? puntos.slice(0, n + 1).map((q, i) => mecer(q, i / (puntos.length - 1))) : puntos;
  const lado = (i, signo) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(n, i + 1)];
    const largo = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const g = (signo * grosor(i)) / 2;
    ctx.lineTo(p[i].x - ((b.y - a.y) / largo) * g, p[i].y + ((b.x - a.x) / largo) * g);
  };
  ctx.beginPath();
  for (let i = 0; i <= n; i++) lado(i, 1);
  for (let i = n; i >= 0; i--) lado(i, -1);
  ctx.fill();
  if (!golpes) return; // las letras terminan en corte recto; los adornos, en gota
  for (const i of [0, n]) {
    ctx.beginPath();
    ctx.arc(p[i].x, p[i].y, grosor(i) / 2, 0, 7);
    ctx.fill();
  }
}

/** Ajusta el lienzo a su tamaño y devuelve lo necesario para dibujar en coordenadas de la hoja. */
export function medirCaligrafia(lienzo, hoja) {
  const densidad = Math.min(devicePixelRatio || 1, 2);
  lienzo.width = Math.round(lienzo.clientWidth * densidad);
  lienzo.height = Math.round(lienzo.clientHeight * densidad);
  return { escala: lienzo.width / hoja.ancho, minimo: (1.1 * hoja.ancho) / lienzo.clientWidth };
}

export function dibujarCaligrafia(lienzo, hoja, { escala, minimo }, colores, avance, hora = 0, brisa = 0) {
  const ctx = lienzo.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  ctx.setTransform(escala, 0, 0, escala, 0, 0);
  const parte = (t) => suave(entre(avance, t.desde, t.hasta));

  hoja.adornos.forEach((t, k) => {
    ctx.fillStyle = colores[t.tono];
    const mecer = (p, s) => {
      const libre = t.suelto ? s * s : 0;
      const onda = Math.sin(hora * 0.9 + s * 5 + k * 1.7);
      return { x: p.x + libre * (onda * 3 - brisa * 6), y: p.y + libre * (onda * 6 + brisa * 22) };
    };
    cinta(ctx, t, parte(t), minimo, { mecer });
  });
  // Un borde vacío alrededor de las letras: los adornos parecen pasar por detrás
  ctx.globalCompositeOperation = 'destination-out';
  for (const t of hoja.letras) cinta(ctx, t, parte(t), minimo, { halo: true });
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = colores.rojo;
  for (const t of hoja.letras) cinta(ctx, t, parte(t), minimo);
  estrella(ctx, hoja.estrella, colores.tinta, suave(entre(avance, 0.7, 0.95)), hora);
}

/** El punto de la i: una estrella de cuatro puntas con una aguja larga hacia arriba. */
function estrella(ctx, { x, y, r, arriba, abajo }, color, avance, hora) {
  if (!avance) return;
  const brillo = avance * (1 + 0.07 * Math.sin(hora * 1.6));
  ctx.fillStyle = color;
  const c = r * 0.17;
  ctx.beginPath();
  ctx.moveTo(x, y - arriba * brillo);
  ctx.quadraticCurveTo(x + c * 0.6, y - c * 3, x + c, y - c);
  ctx.quadraticCurveTo(x + c * 2, y, x + r * brillo, y);
  ctx.quadraticCurveTo(x + c * 2, y, x + c, y + c);
  ctx.quadraticCurveTo(x + c * 0.6, y + c * 3, x, y + abajo * brillo);
  ctx.quadraticCurveTo(x - c * 0.6, y + c * 3, x - c, y + c);
  ctx.quadraticCurveTo(x - c * 2, y, x - r * brillo, y);
  ctx.quadraticCurveTo(x - c * 2, y, x - c, y - c);
  ctx.quadraticCurveTo(x - c * 0.6, y - c * 3, x, y - arriba * brillo);
  ctx.fill();
}
