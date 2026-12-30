import { useEffect, useRef } from 'react';
import { sinMovimiento } from '../hooks/useAlAvanzar';
import { crearTrazo } from './pluma';
import './Hilo.css';

const PLUMA = 0.74; // a qué altura de la pantalla va la punta al bajar
const INERCIA = 260; // ms que tarda en alcanzar al scroll
const VELOCIDAD = 2600; // px por segundo como mucho: se ve escribir, no aparecer
const ECO = 900; // ms que tarda cada contrapunto fino

/**
 * El hilo caligráfico que une las secciones. Va por detrás del contenido y se escribe al
 * bajar; lo escrito se queda. `recorrido(elemento)` devuelve sus trazos ya medidos sobre
 * la página. `espera` retrasa el inicio hasta que la sección suba a esa altura. Cuando la pluma se detiene no se ejecuta nada.
 */
export default function Hilo({ recorrido, espera = Infinity }) {
  const lienzo = useRef(null);

  useEffect(() => {
    const svg = lienzo.current;
    const casa = svg.parentElement;
    let trazos = [], cuadro = 0, antes = 0, bajada = -Infinity;

    const seguir = (ahora) => {
      const ms = antes ? Math.min(ahora - antes, 50) : 8;
      antes = ahora;
      const { top } = casa.getBoundingClientRect();
      if (top <= innerHeight * espera) bajada = Math.max(bajada, innerHeight * PLUMA - top);
      let sigue = false;
      for (const t of trazos) {
        const meta = t.eco ? (bajada > t.arriba ? t.trazo.largo : 0) : t.trazo.paraAltura(bajada);
        const falta = meta - t.va;
        if (falta <= 0) continue;
        if (sinMovimiento()) t.va = meta;
        else if (t.eco) t.va = Math.min(meta, t.va + (t.trazo.largo * ms) / ECO);
        else {
          if (falta > innerHeight * 3) t.va = meta - innerHeight * 3; // llegó desde un enlace del menú
          t.va = falta < 2 ? meta : t.va + Math.min(falta * (1 - Math.exp(-ms / INERCIA)), (VELOCIDAD * ms) / 1000);
        }
        t.trazo.hasta(t.va);
        sigue ||= t.va < meta;
      }
      cuadro = sigue ? requestAnimationFrame(seguir) : 0;
    };
    const pedir = () => {
      if (cuadro) return;
      antes = 0;
      cuadro = requestAnimationFrame(seguir);
    };

    const medir = () => {
      const avances = trazos.map(({ va, trazo }) => va >= trazo.largo);
      const alturas = trazos.map(({ va, trazo }) => trazo.puntos[Math.min(trazo.puntos.length - 1, Math.round(va / 5))].y);
      const { alto, trazos: nuevos } = recorrido(casa);
      svg.replaceChildren();
      svg.style.height = `${alto}px`;
      trazos = nuevos.map(({ ruta, estilo, eco }, i) => {
        const trazo = crearTrazo(svg, ruta, estilo);
        const arriba = Math.max(...trazo.puntos.map((p) => p.y));
        // Lo que ya estaba escrito sigue escrito aunque la página cambie de tamaño
        const va = avances[i] ? trazo.largo : alturas[i] && !eco ? trazo.paraAltura(Math.min(alturas[i], bajada)) : 0;
        trazo.hasta(va);
        return { trazo, eco, arriba, va };
      });
      pedir();
    };

    const tamano = new ResizeObserver(medir);
    tamano.observe(casa);
    addEventListener('scroll', pedir, { passive: true });
    return () => {
      cancelAnimationFrame(cuadro);
      tamano.disconnect();
      removeEventListener('scroll', pedir);
      svg.replaceChildren();
    };
  }, [recorrido, espera]);

  return <svg ref={lienzo} className="hilo" aria-hidden="true" />;
}
