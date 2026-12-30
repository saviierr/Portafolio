import { useRef } from 'react';
import { useAlAvanzar } from '../hooks/useAlAvanzar';
import { dibujarFirma, prepararFirma } from './dibujarFirma';

let firma = null; // se calcula una vez, la primera vez que se ve

/** «Savier» en caligrafía, para la carta del carrusel. Decorativa. */
export default function Firma() {
  const lienzo = useRef(null);

  useAlAvanzar(lienzo, () => {
    firma ??= prepararFirma();
    const color = getComputedStyle(lienzo.current).getPropertyValue('--rojo');
    dibujarFirma(lienzo.current, firma, color);
  });

  return (
    <canvas
      ref={lienzo}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    />
  );
}
