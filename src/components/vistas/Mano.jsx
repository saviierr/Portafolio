// Los 21 puntos que MediaPipe busca en una mano, medidos desde la yema del índice
const MUNECA = [25, 250];
const DEDOS = [
  [[-22, 212], [-58, 176], [-84, 144], [-103, 114]],
  [[-5, 122], [-4, 76], [-2, 36], [0, 0]],
  [[28, 118], [37, 84], [41, 60], [43, 38]],
  [[57, 125], [67, 97], [72, 78], [75, 60]],
  [[84, 140], [96, 118], [102, 104], [107, 90]],
];
const linea = (puntos) => `M${puntos.map((p) => p.join(' ')).join('L')}`;

const PALMA = `${linea([MUNECA, DEDOS[0][0], ...DEDOS.slice(1).map((d) => d[0])])}Z`;
const TRAZOS = DEDOS.map(linea).join('');
const BRAZO = 'M8 235L2 560L72 560L74 175Z';
const HUESOS = `${PALMA}${TRAZOS}`;

/** Una mano detectada. (x, y) es la yema del índice en una imagen de 640 × 480. */
export default function Mano({ x, y, distancia }) {
  return (
    <svg className="mano" viewBox="0 0 640 480" aria-hidden="true">
      <g transform={`translate(${x} ${y})`}>
        {/* Más lejos de la cámara, más pequeña */}
        <g className="mano-escala" style={{ transform: `scale(${60 / distancia})` }}>
          {['mano-borde', 'mano-piel'].map((clase) => (
            <g key={clase} className={clase}>
              <path d={BRAZO} />
              <path d={PALMA} />
              <path d={TRAZOS} fill="none" />
            </g>
          ))}
          <path className="mano-huesos" d={HUESOS} />
          {[MUNECA, ...DEDOS.flat()].map(([px, py]) => (
            <circle key={`${px} ${py}`} className="mano-punto" cx={px} cy={py} r="5" />
          ))}
        </g>
      </g>
    </svg>
  );
}
