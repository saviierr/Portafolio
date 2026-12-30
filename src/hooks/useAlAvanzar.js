import { useEffect, useRef } from 'react';

/**
 * Llama a `dibujar(caja)` cuando el elemento está cerca de la pantalla y algo cambió:
 * el scroll, el tamaño o el modo noche. Como mucho una vez por cuadro.
 * `medir`, si existe, se llama antes al montar, y al cambiar el tamaño.
 */
export function useAlAvanzar(ref, dibujar, medir) {
  const acciones = useRef({});
  useEffect(() => {
    acciones.current = { dibujar, medir };
  });

  useEffect(() => {
    const elemento = ref.current;
    let cuadro = 0;
    let cerca = false;
    let porMedir = true;

    const pintar = () => {
      cuadro = 0;
      if (!cerca) return;
      if (porMedir) acciones.current.medir?.();
      porMedir = false;
      acciones.current.dibujar(elemento.getBoundingClientRect());
    };
    const pedir = () => {
      if (cerca && !cuadro) cuadro = requestAnimationFrame(pintar);
    };
    const pedirMedida = () => {
      porMedir = true;
      pedir();
    };

    const vista = new IntersectionObserver(([entrada]) => {
      cerca = entrada.isIntersecting;
      pedir();
    }, { rootMargin: '20% 0px' });
    vista.observe(elemento);
    const tamano = new ResizeObserver(pedirMedida);
    tamano.observe(elemento);
    const modo = new MutationObserver(pedir);
    modo.observe(document.documentElement, { attributeFilter: ['class'] });
    const quieto = matchMedia('(prefers-reduced-motion: reduce)');
    quieto.addEventListener('change', pedirMedida);
    addEventListener('scroll', pedir, { passive: true });

    return () => {
      cancelAnimationFrame(cuadro);
      vista.disconnect();
      tamano.disconnect();
      modo.disconnect();
      quieto.removeEventListener('change', pedirMedida);
      removeEventListener('scroll', pedir);
    };
  }, [ref]);
}

export const sinMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const entre = (valor, a, b) => Math.min(1, Math.max(0, (valor - a) / (b - a)));
