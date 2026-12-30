import { UNION } from './dibujarCaligrafia';
import { cajaEn, enCelular, finDelTexto } from './medidas';
import { Ruta } from './pluma';

/**
 * Por dónde pasa el hilo. Todo se mide de la página real: el hilo va por detrás de las
 * tarjetas y se adorna solo donde queda espacio vacío. Celular y escritorio son
 * recorridos distintos.
 */
export const estilo = () => (enCelular() ? { fino: 1.4, grueso: 3.2, ritmo: 300 } : { fino: 1.8, grueso: 7 });
const negro = () => ({ fino: enCelular() ? 0.9 : 1.1, grueso: enCelular() ? 1.8 : 3.4, ritmo: 260, tono: 'tinta' });

function medirPagina(main) {
  const uno = (sel) => main.querySelector(sel);
  const caja = (sel) => cajaEn(uno(sel), main);
  return {
    titulo: { ...caja('#proyectos > .titulo'), fin: finDelTexto(uno('#proyectos > .titulo'), main) },
    paneles: [...main.querySelectorAll('.proyecto-panel')].map((e) => cajaEn(e, main)),
    pestanas: [...main.querySelectorAll('.proyecto-pestana')].map((e) => cajaEn(e, main)),
    habilidades: { ...caja('#habilidades > .titulo'), fin: finDelTexto(uno('#habilidades > .titulo'), main) },
    grupos: [...main.querySelectorAll('.habilidades-grupo')].map((e) => cajaEn(e, main)),
    nombres: Math.max(...[...main.querySelectorAll('.habilidades-grupo > :first-child')].map((e) => finDelTexto(e, main))),
    columna: caja('.habilidades-grupo > :last-child').x,
    nombre: caja('.sobre-nombre'),
    texto: caja('.sobre-texto'),
    origen: caja('.origen'),
  };
}

const enNombre = ({ nombre }, { x, y }) => ({ x: nombre.x + (x / 900) * nombre.ancho, y: nombre.y + (y / 800) * nombre.alto });

/** De «Proyectos» hasta la caligrafía, y de ella hasta la laptop. */
export function recorridoPagina(main) {
  const m = medirPagina(main);
  return { alto: m.origen.y, trazos: enCelular() ? celular(m) : escritorio(m) };
}

function escritorio(m) {
  const { titulo, paneles: [p1, p2, p3], pestanas, habilidades: h, grupos, nombre, texto, origen, columna, nombres } = m;
  const { x: izq, derecha: der, ancho } = p1;

  // Apertura: un caracol que se suelta en tres óvalos entrelazados, al lado de «Proyectos»
  const x0 = titulo.fin + ancho * 0.07, yc = titulo.y + titulo.alto * 0.62;
  const e = Math.min(1, (der - x0) / 880);
  const base = yc + 30;
  const hilo = new Ruta(x0 + 40 * e, yc + 2, -90)
    .ovalo(x0 + 30 * e, yc + 2, 10 * e, 9, 0, -270)
    .ovalo(x0 + 34 * e, yc + 2, 32 * e, 27, 0, -270)
    .a(x0 + 190 * e, base - 6, -10, 1.1)
    .ovalo(x0 + 350 * e, base - 38, 84 * e, 38, 90, -360, -14)
    .ovalo(x0 + 446 * e, base - 44, 104 * e, 46, 90, -360, -14)
    .ovalo(x0 + 552 * e, base - 36, 58 * e, 28, 90, -360, -14)
    .a(der - 190 * e, yc - 20, 0, 1.1)
    .a(der - 84, p1.y + 70, 94, 1.2);

  // Entre PrediVenta y el piano: cruza hacia la izquierda
  const g1 = (p1.abajo + p2.y) / 2;
  hilo.a(der - 150, p1.abajo - 60, 100)
    .a(der - 280, g1 + 12, 182, 1.1)
    .ovalo(der - 400, g1 - 6, 58, 27, 90, 360, 14)
    .marca('cuentas', 5)
    .a(der - 590, g1 + 2, 176, 1.1)
    .a(Math.max(pestanas[1].derecha + 60, der - 740), p2.y + 60, 104, 1.1);

  // Entre el piano y este portafolio: vuelve hacia la derecha
  const g2 = (p2.abajo + p3.y) / 2, xb = Math.max(pestanas[2].derecha + 70, izq + ancho * 0.4);
  hilo.a(xb, p2.abajo - 60, 80)
    .a(xb + 110, g2 + 12, -2, 1.1)
    .ovalo(xb + 230, g2 - 6, 58, 27, 90, -360, -14)
    .marca('cuentas', 5)
    .a(xb + 390, g2, 4, 1.1)
    .a(der - 130, p3.y + 60, 84, 1.1);

  // Habilidades: óvalos entrelazados en el hueco del título, y baja por el margen de las columnas
  const hueco = columna - nombres, canal = Math.max(columna - 62, columna - hueco / 2);
  const vaiven = Math.min(14, hueco / 2 - 14), fin = grupos.at(-1).abajo;
  const libre = der - Math.max(h.fin, canal) - 90;
  const r = Math.min(150, libre / 3.6), hx = der - libre * 0.42;
  const arriba = p3.abajo + 24, piso = grupos[0].y - 34;
  const ry = Math.min(64, (piso - arriba) / 2.5);
  hilo.a(der - 70, p3.abajo - 40, 90)
    .ovalo(hx + r * 0.7, piso - ry, r, ry, 90, 360, 14, 1.15)
    .ovalo(hx - r * 0.1, piso - ry * 1.1, r * 1.15, ry * 1.1, 90, 360, 14)
    .ovalo(hx - r * 1.05, piso - ry * 0.7, r * 0.62, ry * 0.62, 90, 360, 14)
    .a(canal, grupos[0].y + 90, 90, 1.25);
  const tramos = Math.max(3, Math.round((fin - grupos[0].y - 90) / 175));
  for (let i = 1; i <= tramos; i++) {
    const y = grupos[0].y + 90 + ((fin - grupos[0].y - 90) * i) / tramos;
    const lado = i % 2 ? vaiven : -vaiven;
    if (hueco > 130 && (i === 3 || i === tramos - 1)) hilo.ovalo(canal - 26, y - 26, 24, 42, 0, 360, 12);
    else hilo.a(canal + lado, y - 20, 90, 1.15);
    if (i % 2) hilo.marca('cuentas', 6);
  }

  // Entra en la caligrafía por su remate de arriba
  const union = enNombre(m, UNION.entra);
  hilo.a(Math.max(canal + 90, union.x + nombre.ancho * 0.22), nombre.y - 6, 70, 1.1)
    .a(union.x + nombre.ancho * 0.16, union.y + 26, 196, 1.35)
    .a(union.x, union.y, UNION.entra.angulo);

  // Sale por el remate de abajo y cruza hacia la laptop
  const sale = enNombre(m, UNION.sale);
  const banda = (Math.max(texto.abajo, nombre.abajo) + origen.y) / 2;
  const salida = new Ruta(sale.x, sale.y, UNION.sale.angulo)
    .a(Math.min(sale.x + 34, texto.x - 14), (sale.y + banda) / 2, 96)
    .a(sale.x - 120, banda + 8, 182, 1.1)
    .ovalo(sale.x - 250, banda - 8, 62, 28, 90, 360, 14)
    .marca('cuentas', 5)
    .a(izq + ancho * 0.16, banda + 6, 176, 1.1)
    .a(izq + ancho * ENTRADA, origen.y, 90, 1.15);

  // Contrapuntos finos en tinta, como en el nombre
  const eco = new Ruta(x0 + 226 * e, base + 14, -36)
    .a(x0 + 440 * e, base - 104, 2, 1.2)
    .a(x0 + 640 * e, base - 30, 48, 1.1)
    .ovalo(x0 + 668 * e, base - 14, 24 * e, 15, 0, 300);
  const cruce = new Ruta(hx + r * 1.9, piso - ry * 0.3, 215)
    .a(hx, piso + 6, 180, 1.1)
    .a(hx - r * 1.95, piso - ry * 0.9, 270, 1.2)
    .a(hx - r * 1.2, piso - ry * 2, 0, 1.1)
    .ovalo(hx - r * 1.1, piso - ry * 1.72, 22, 15, 270, 290);
  const brillo = new Ruta(der - 60 * e, yc - 14, 0).a(der - 59 * e, yc - 14, 0).marca('estrella', 15);

  return [
    { ruta: hilo, estilo: estilo() },
    { ruta: salida, estilo: estilo() },
    { ruta: eco, estilo: negro(), eco: true },
    { ruta: cruce, estilo: negro(), eco: true },
    { ruta: brillo, estilo: { ...negro(), fino: 0 }, eco: true },
  ];
}

function celular(m) {
  const { titulo, paneles: [p1, p2, p3], pestanas, habilidades: h, grupos, nombre, origen } = m;
  const { x: izq, derecha: der } = p1;
  const md = der + 10, mi = izq - 10; // los dos márgenes
  // Baja por un margen con un vaivén corto
  const margen = (hilo, x, desde, hasta) => {
    const tramos = Math.max(1, Math.round((hasta - desde) / 260));
    for (let i = 1; i <= tramos; i++) hilo.a(x + (i === tramos ? 0 : i % 2 ? 4 : -4), desde + ((hasta - desde) * i) / tramos, 90, 1.1);
    return hilo;
  };
  // Cruza de un margen al otro por el hueco que deja una tarjeta encima de la siguiente
  const cruzar = (hilo, de, hacia, y) => {
    const s = Math.sign(hacia - de), medio = (de + hacia) / 2 + s * 20;
    return hilo.a(de + s * 60, y + 7, s > 0 ? 0 : 180, 1.1)
      .ovalo(medio, y - 1, 26, 12, 90, s > 0 ? -360 : 360, s * -10)
      .marca('cuentas', 3.2)
      .a(hacia - s * 60, y - 3, s > 0 ? 0 : 180, 1.1);
  };

  const x0 = titulo.fin + 26, yc = titulo.y + titulo.alto * 0.6;
  const e = Math.min(1, (der - x0) / 150);
  const hilo = new Ruta(x0 + 21 * e, yc, -90)
    .ovalo(x0 + 16 * e, yc, 5 * e, 4.5, 0, -270)
    .ovalo(x0 + 17 * e, yc, 16 * e, 13, 0, -270)
    .ovalo(x0 + 76 * e, yc - 5, 26 * e, 14, 90, -360, -14)
    .ovalo(x0 + 102 * e, yc - 6, 21 * e, 12, 90, -360, -14)
    .a(der - 26, yc - 3, 12, 1.1)
    .a(md, p1.y + 16, 90, 1.1);
  margen(hilo, md, p1.y + 16, p1.abajo - 10);
  cruzar(hilo, md, mi, (p1.abajo + pestanas[1].y) / 2);
  hilo.a(mi, p2.y + 10, 90, 1.1);
  margen(hilo, mi, p2.y + 10, p2.abajo - 10);
  cruzar(hilo, mi, md, (p2.abajo + pestanas[2].y) / 2);
  hilo.a(md, p3.y + 10, 90, 1.1);
  margen(hilo, md, p3.y + 10, h.y - 20);
  // En cada grupo de Habilidades cuelga un bucle al lado del nombre
  let antes = h.y - 20;
  grupos.forEach((g, i) => {
    const y = g.y + (i ? 42 : 30);
    margen(hilo, md, antes, y - 20);
    hilo.ovalo(md - 32, y, 32, 13, 0, 360, i % 2 ? 8 : -8).ovalo(md - 21, y + 5, 21, 9, 0, 360);
    antes = y + 5;
  });
  const union = enNombre(m, UNION.entra);
  margen(hilo, md, antes, nombre.y - 24).marca('cuentas', 3.6)
    .a(union.x + (md - union.x) * 0.55, union.y + 5, 190, 1.2)
    .a(union.x, union.y, UNION.entra.angulo);

  const sale = enNombre(m, UNION.sale);
  const salida = new Ruta(sale.x, sale.y, UNION.sale.angulo).a(md, sale.y + 26, 90);
  margen(salida, md, sale.y + 26, origen.y); // termina en el margen, donde lo toma la laptop
  const eco = new Ruta(x0 + 44 * e, yc + 12, -35).a(x0 + 90 * e, yc - 22, 0, 1.2).a(x0 + 136 * e, yc + 6, 30, 1.1);
  return [
    { ruta: hilo, estilo: estilo() },
    { ruta: salida, estilo: estilo() },
    { ruta: eco, estilo: negro(), eco: true },
  ];
}

/** Parte del ancho por donde el hilo entra a la escena de la laptop y a Contacto, en escritorio. */
const ENTRADA = 0.06;
const SALIDA = 0.968;
export const lineaDeEntrada = (izq, ancho) => (enCelular() ? izq - 10 : izq + ancho * SALIDA);

/** El hilo dibuja la laptop de un solo trazo, en su caja `l` de 560 × 340: la base y luego la pantalla. */
export function recorridoLaptop(l, { izq, der }) {
  const k = l.ancho / 560, s = enCelular() ? -1 : 1; // en celular entra por la derecha
  const X = (x) => l.x + l.ancho / 2 + s * (x - 280) * k;
  const Y = (y) => l.y + y * k;
  const A = (g) => (s > 0 ? g : 180 - g);
  const entra = s > 0 ? izq + (der - izq) * ENTRADA : der + 10;
  const ruta = new Ruta(entra, 0, 90)
    .a(entra + s * 4, 96, 90);
  if (s > 0) ruta.ovalo(entra + 30, 150, 26, 40, 180, -360, 12).marca('cuentas', 5);
  ruta.a(entra + s * 6, (Y(300) - 60) * 0.7, 90)
    .a(X(18), Y(302), A(0), 1.2);
  const llega = ruta.d;
  const linea = (x, y, g) => ruta.a(X(x), Y(y), A(g), 0.85);
  linea(280, 302, 0); linea(536, 302, 0);
  ruta.a(X(506), Y(330), A(180), 1.4);
  linea(280, 330, 180); linea(54, 330, 180);
  ruta.a(X(24), Y(302), A(-60), 1.3).a(X(60), Y(278), A(-90), 1.1);
  linea(60, 150, -90); linea(60, 26, -90);
  ruta.a(X(76), Y(10), A(0));
  linea(280, 10, 0); linea(484, 10, 0);
  ruta.a(X(500), Y(26), A(90));
  linea(500, 150, 90); linea(500, 268, 90);
  ruta.a(X(546), Y(302), A(8), 1.3);
  if (s > 0) ruta.a(X(640), Y(290), -20, 1.1).ovalo(X(668), Y(262), 22, 14, 90, -300, -14);
  return { ruta, llega };
}

/** De la pantalla a la figura: por aquí sale la idea. */
export function recorridoSalida(vidrio, figura) {
  const medio = (vidrio.y + figura.y) / 2;
  return new Ruta(vidrio.x, vidrio.y, -90)
    .ovalo(vidrio.x - 13, medio, 13, 17, 0, -360, 10)
    .a(figura.x, figura.y, -90);
}

/** Cierre: el hilo termina en un colgante con cuentas y la estrella de la «i». */
export function recorridoContacto(seccion) {
  const uno = (sel) => cajaEn(seccion.querySelector(sel), seccion);
  const fila = uno('.contacto-canales'), titulo = uno('.contacto-titulo'), etiqueta = uno('.contacto-etiqueta');
  const { x: izq, derecha: der, ancho } = fila;
  if (enCelular()) {
    const y = etiqueta.y - 6, cx = der - 46;
    const hilo = new Ruta(lineaDeEntrada(izq, ancho), 0, 90)
      .a(izq + 70, y - 22, 0, 1.2)
      .ovalo(cx - 80, y - 30, 32, 13, 90, -360, -12)
      .ovalo(cx - 14, y - 24, 24, 12, 90, -270, -12)
      .a(cx, y - 2, 90, 1.2).marca('cuentas', 3.6)
      .a(cx, y + 18, 90).marca('estrella', 9);
    return { alto: titulo.y + titulo.alto, trazos: [{ ruta: hilo, estilo: estilo() }] };
  }
  const libre = finDelTexto(seccion.querySelector('.contacto-titulo'), seccion) + 40;
  // Óvalos que se estrechan y un colgante: cuentas y la estrella de la «i»
  const cx = (libre + der) / 2, r = Math.min(120, (der - libre) / 3.2);
  const y = titulo.y + 34, fin = fila.y - 58;
  const hilo = new Ruta(lineaDeEntrada(izq, ancho), 0, 90)
    .ovalo(cx + r * 0.45, y - 46, r, 46, 90, 360, 14, 1.15)
    .ovalo(cx - r * 0.2, y - 48, r * 1.1, 50, 90, 360, 14)
    .a(cx - r * 1.15, y + 34, 90, 1.1)
    .a(cx - r * 0.5, y + 74, 0, 1.1)
    .ovalo(cx - r * 0.1, y + 58, 30, 17, 90, -360, -12)
    .a(cx + r * 0.5, y + 104, 90, 1.15).marca('cuentas', 6)
    .a(cx + r * 0.5, Math.max(y + 150, fin - 46), 90).marca('estrella', 17);
  const eco = new Ruta(cx - r * 1.5, y - 10, -70)
    .a(cx, y - 116, 2, 1.2)
    .a(cx + r * 1.45, y - 20, 100, 1.1)
    .ovalo(cx + r * 1.18, y + 18, 24, 15, 0, 300);
  return { alto: fila.y, trazos: [{ ruta: hilo, estilo: estilo() }, { ruta: eco, estilo: negro(), eco: true }] };
}
