import { useEffect, useRef } from 'react';
import { sinMovimiento } from '../hooks/useAlAvanzar';
import { dibujarCaligrafia, medirCaligrafia, prepararCaligrafia } from './dibujarCaligrafia';

const DURACION = 1500; // ms que tarda en escribirse

/**
 * «Savier» en caligrafía ornamental. Se escribe al entrar en la pantalla y después los
 * remates se mecen: siempre un poco, y más al hacer scroll. Solo se mueve mientras se ve.
 */
export default function Caligrafia() {
  const lienzo = useRef(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const hoja = prepararCaligrafia();
    let medida, colores;
    let avance = 0, hora = 0, antes = 0, cuadro = 0;
    let brisa = 0, impulso = 0, altura = scrollY;

    const pintar = () => dibujarCaligrafia(canvas, hoja, medida, colores, avance, hora, brisa);
    const medir = () => {
      medida = medirCaligrafia(canvas, hoja);
      pintar();
    };
    const leerColores = () => {
      const estilo = getComputedStyle(canvas);
      colores = { rojo: estilo.getPropertyValue('--rojo').trim(), tinta: estilo.getPropertyValue('--tinta').trim() };
    };

    const seguir = (ahora) => {
      const ms = antes ? Math.min(ahora - antes, 50) : 8;
      antes = ahora;
      avance = Math.min(1, avance + ms / DURACION);
      hora += ms / 1000;
      // El scroll empuja los remates y un resorte los devuelve a su sitio
      const empuje = Math.max(-1, Math.min(1, (scrollY - altura) / 40));
      altura = scrollY;
      impulso += (empuje * 60 - brisa * 45 - impulso * 7) * (ms / 1000);
      brisa = Math.max(-1.2, Math.min(1.2, brisa + impulso * (ms / 1000)));
      pintar();
      cuadro = requestAnimationFrame(seguir);
    };

    leerColores();
    const vista = new IntersectionObserver(([entrada]) => {
      cancelAnimationFrame(cuadro);
      cuadro = antes = 0;
      if (!entrada.isIntersecting || (!avance && entrada.intersectionRatio < 0.25)) return;
      if (sinMovimiento()) {
        avance = 1;
        pintar();
        return;
      }
      altura = scrollY;
      cuadro = requestAnimationFrame(seguir);
    }, { threshold: [0, 0.25] });
    vista.observe(canvas);
    const tamano = new ResizeObserver(medir);
    tamano.observe(canvas);
    const modo = new MutationObserver(() => {
      leerColores();
      pintar();
    });
    modo.observe(document.documentElement, { attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(cuadro);
      vista.disconnect();
      tamano.disconnect();
      modo.disconnect();
    };
  }, []);

  return <canvas ref={lienzo} className="sobre-nombre" aria-hidden="true" />;
}
