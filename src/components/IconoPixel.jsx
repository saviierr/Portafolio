import { DIBUJOS } from './dibujosPixel';

const COLORES = { k: 'var(--icono-linea, var(--tinta))', r: 'var(--rojo)', a: 'var(--lapiz)', p: 'var(--icono-papel, var(--papel))' };

// Cada color es un solo trazo: une los cuadros seguidos de una fila
const trazosDe = (dibujo) => {
  const trazos = {};
  dibujo.split('\n').forEach((fila, y) => {
    for (const { 0: tramo, index } of fila.matchAll(/([krap])\1*/g)) {
      trazos[tramo[0]] = `${trazos[tramo[0]] ?? ''}M${index} ${y}h${tramo.length}v1h-${tramo.length}z`;
    }
  });
  return Object.entries(trazos);
};
const LISTOS = Object.fromEntries(Object.entries(DIBUJOS).map(([nombre, d]) => [nombre, trazosDe(d)]));

/** Icono decorativo: el texto de al lado dice lo mismo. */
export default function IconoPixel({ nombre, className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {LISTOS[nombre].map(([color, d]) => <path key={color} d={d} fill={COLORES[color]} />)}
    </svg>
  );
}
