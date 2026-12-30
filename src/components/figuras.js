/**
 * Una sola figura de diez trazos que cambia de forma: un foco, el boceto de una
 * aplicación y un sistema conectado. Cada trazo es el mismo de principio a fin, por eso
 * una idea se transforma en la siguiente en vez de reemplazarla. Hoja de 400 × 300.
 */
const caja = (x, y, ancho, alto, r) =>
  `M ${x + r} ${y} H ${x + ancho - r} Q ${x + ancho} ${y} ${x + ancho} ${y + r} V ${y + alto - r} Q ${x + ancho} ${y + alto} ${x + ancho - r} ${y + alto} `
  + `H ${x + r} Q ${x} ${y + alto} ${x} ${y + alto - r} V ${y + r} Q ${x} ${y} ${x + r} ${y}`;

// Los cables del sistema hacen un bucle, como el hilo de la página. También guían las cuentas
export const CABLES = [
  'M 128 170 C 146 190 168 182 161 164 C 154 150 138 161 146 177 C 153 188 166 172 176 172',
  'M 246 172 C 264 192 286 184 279 166 C 272 152 256 163 264 179 C 271 190 284 174 296 174',
];

// Por trazo: [tono, foco, boceto, sistema]
const TRAZOS = [
  ['rojo', 'M 174 216 C 174 184 128 170 128 118 C 128 74 160 44 200 44 C 240 44 272 74 272 118 C 272 170 226 184 226 216', caja(60, 38, 280, 212, 14), caja(0, 118, 128, 98, 10)],
  ['rojo', 'M 186 212 L 178 138 C 174 112 200 112 200 138 C 200 112 226 112 222 138 L 214 212', 'M 88 196 C 118 200 128 152 158 160 C 190 168 196 112 234 118', CABLES[0]],
  ['tinta', 'M 172 230 H 228', 'M 60 72 H 340', 'M 64 218 V 240 H 34 H 94'],
  ['tinta', 'M 176 244 H 224', 'M 88 100 H 190', 'M 20 144 H 78'],
  ['rojo', 'M 186 258 C 190 268 210 268 214 258', 'M 88 122 H 152', CABLES[1]],
  ['tinta', 'M 94 118 H 62', 'M 264 214 V 176', caja(176, 84, 70, 166, 9)],
  ['tinta', 'M 124 46 L 104 26', 'M 288 214 V 150', 'M 192 116 H 230'],
  ['tinta', 'M 276 46 L 296 26', 'M 312 214 V 126', 'M 192 218 H 230'],
  ['tinta', 'M 306 118 H 338', 'M 250 224 H 326', 'M 296 124 V 216 C 296 242 400 242 400 216 V 124'],
  ['tinta', 'M 200 16 V -12', caja(88, 212, 66, 22, 11), 'M 296 124 C 296 98 400 98 400 124 C 400 150 296 150 296 124'],
];

const PUNTOS = 120; // suficientes para que las esquinas redondas se vean redondas
const suave = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
const entre = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

function puntear(d) {
  const ruta = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  ruta.setAttribute('d', d);
  const largo = ruta.getTotalLength();
  return Array.from({ length: PUNTOS }, (_, i) => {
    const { x, y } = ruta.getPointAtLength((largo * i) / (PUNTOS - 1));
    return [x, y];
  });
}

/** Una cinta: más gruesa donde el trazo baja, igual que en la caligrafía. */
function cinta(p, fino, grueso) {
  let ida = '', vuelta = '';
  for (let i = 0; i < p.length; i++) {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)];
    const largo = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const g = (fino + grueso * Math.max(0, (b[1] - a[1]) / largo) ** 2) / 2;
    const dx = (-(b[1] - a[1]) / largo) * g, dy = ((b[0] - a[0]) / largo) * g;
    ida += `${i ? 'L' : 'M'}${(p[i][0] + dx).toFixed(1)} ${(p[i][1] + dy).toFixed(1)}`;
    vuelta = `L${(p[i][0] - dx).toFixed(1)} ${(p[i][1] - dy).toFixed(1)}${vuelta}`;
  }
  return `${ida}${vuelta}Z`;
}

/**
 * Prepara la figura. `pintar(etapa, semilla, escala)` dibuja un punto entre 0 y 3:
 * 0 es una espiral diminuta en `semilla` (la pantalla de la laptop), 1 el foco,
 * 2 el boceto y 3 el sistema.
 */
export function crearFigura(svg) {
  const trazos = TRAZOS.map(([tono, ...formas]) => {
    const elemento = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    elemento.setAttribute('class', `hilo-${tono}`);
    svg.prepend(elemento);
    return { elemento, formas: formas.map(puntear) };
  });
  const espiral = (n, [x, y]) => Array.from({ length: PUNTOS }, (_, i) => {
    const t = i / PUNTOS, giro = t * 9 + n * 0.63, r = 3 + t * 15;
    return [x + Math.cos(giro) * r, y + Math.sin(giro) * r];
  });
  let antes = '';

  return {
    pintar(etapa, semilla, escala) {
      const clave = `${etapa.toFixed(4)} ${semilla} ${escala}`;
      if (clave === antes) return;
      antes = clave;
      const tramo = Math.min(2, Math.floor(etapa)), t = etapa - tramo;
      trazos.forEach(({ elemento, formas }, n) => {
        const e = suave(entre(t, n * 0.035, 0.65 + n * 0.035));
        const a = tramo ? formas[tramo - 1] : espiral(n, semilla), b = formas[tramo];
        // Viajan en arco, unos hacia cada lado, para que el cambio parezca un gesto
        const arco = Math.sin(Math.PI * e) * (n % 2 ? 26 : -26);
        const puntos = a.map(([x, y], i) => [
          x + (b[i][0] - x) * e + arco,
          y + (b[i][1] - y) * e - Math.sin(Math.PI * e + i / 19) * Math.sin(Math.PI * e) * 12,
        ]);
        elemento.setAttribute('d', cinta(puntos, 2.6 / escala, 2.6 / escala));
        elemento.style.opacity = tramo ? 1 : entre(t, 0, 0.12);
      });
    },
  };
}
