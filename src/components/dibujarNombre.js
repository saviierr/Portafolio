/**
 * Dibuja el nombre con líneas cruzadas, como una sombra a tinta.
 * Cada familia de líneas aparece solo donde la sombra es más oscura
 * que su umbral: así se suman capas lejos de la luz.
 */
const LINEAS = [
  { angulo: -45, separacion: 5.5, umbral: 0.12, grosor: 1.1 },
  { angulo: 45, separacion: 5.5, umbral: 0.42, grosor: 1 },
  { angulo: -12, separacion: 5, umbral: 0.62, grosor: 1 },
  { angulo: 80, separacion: 4.5, umbral: 0.8, grosor: 1 },
];
const MARGEN = 4;
const PASO = 4; // distancia entre los puntos que se revisan en cada línea

const fuente = (px) => `1000 ${px}px 'Recursive Variable'`;

/** Prepara el lienzo y guarda qué píxeles están dentro de las letras. */
export function medirNombre(canvas, nombre) {
  const ancho = canvas.clientWidth;
  const alto = canvas.clientHeight;
  if (!ancho || !alto) return null;

  const densidad = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(ancho * densidad);
  canvas.height = Math.round(alto * densidad);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(densidad, 0, 0, densidad, 0, 0);

  const molde = document.createElement('canvas');
  molde.width = ancho;
  molde.height = alto;
  const m = molde.getContext('2d', { willReadFrequently: true });
  m.font = fuente(100);
  const tamano = (100 * (ancho - MARGEN * 2)) / m.measureText(nombre).width;
  const base = alto / 2 + tamano * 0.36;
  m.font = fuente(tamano);
  m.fillText(nombre, MARGEN, base);
  const pixeles = m.getImageData(0, 0, ancho, alto).data;

  const dentro = (x, y) =>
    x > 0 && y > 0 && x < ancho - 1 && y < alto - 1 &&
    pixeles[((y | 0) * ancho + (x | 0)) * 4 + 3] > 120;

  return { ctx, nombre, ancho, alto, tamano, base, dentro };
}

export function dibujarNombre({ ctx, nombre, ancho, alto, tamano, base, dentro }, luz) {
  const raiz = document.documentElement;
  const estilos = getComputedStyle(raiz);
  const boceto = raiz.classList.contains('boceto');
  const chico = tamano < 160; // en celular, trazo más fino y junto
  const diagonal = Math.hypot(ancho, alto);
  const foco = luz ?? { x: ancho * 0.2, y: alto * 0.1 };

  ctx.clearRect(0, 0, ancho, alto);
  ctx.font = fuente(tamano);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = estilos.getPropertyValue(boceto ? '--lapiz' : '--tinta');

  // Contorno. Al vaciar el interior se borran los trazos cruzados de la fuente
  ctx.lineWidth = boceto || chico ? 3 : 5;
  ctx.setLineDash(boceto ? [6, 8] : []);
  ctx.strokeText(nombre, MARGEN, base);
  ctx.setLineDash([]);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillText(nombre, MARGEN, base);
  ctx.globalCompositeOperation = 'source-over';

  const sombra = (x, y) => Math.hypot(x - foco.x, (y - foco.y) * 1.3) / (diagonal * 0.62);

  for (const { angulo, separacion, umbral, grosor } of boceto ? LINEAS.slice(0, 1) : LINEAS) {
    const rad = (angulo * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sen = Math.sin(rad);
    const salto = separacion * (boceto ? 2.4 : 1) * (chico ? 0.72 : 1);

    ctx.lineWidth = chico ? grosor * 0.7 : grosor;
    ctx.beginPath();
    for (let lado = -diagonal / 2; lado < diagonal / 2; lado += salto) {
      const irregular = Math.sin(lado * 12.9) * 0.05; // evita un borde de sombra perfecto
      let trazando = false;
      for (let avance = -diagonal / 2; avance < diagonal / 2; avance += PASO) {
        const pulso = lado + Math.sin(avance * 0.05 + lado) * 0.7; // temblor de la mano
        const x = ancho / 2 + cos * avance - sen * pulso;
        const y = alto / 2 + sen * avance + cos * pulso;
        const visible = dentro(x, y) && (boceto || sombra(x, y) + irregular > umbral);
        if (visible && trazando) ctx.lineTo(x, y);
        else if (visible) ctx.moveTo(x, y);
        trazando = visible;
      }
    }
    ctx.stroke();
  }

  if (boceto) {
    // Guías del dibujante: línea base, altura de minúsculas y de mayúsculas
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const y of [base, base - tamano * 0.53, base - tamano * 0.7]) {
      ctx.moveTo(0, y);
      ctx.lineTo(ancho, y);
    }
    ctx.stroke();
  }
}
