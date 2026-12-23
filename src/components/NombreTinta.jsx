import { useEffect, useRef, useState } from 'react';
import { dibujarNombre, medirNombre } from './dibujarNombre';
import './NombreTinta.css';

/**
 * El nombre siempre existe como texto. El canvas solo lo cubre cuando
 * la fuente cargó y el dibujo salió bien; si algo falla, se ve el texto.
 */
export default function NombreTinta({ nombre, apellido }) {
  const lienzo = useRef(null);
  const [dibujado, setDibujado] = useState(false);

  useEffect(() => {
    const canvas = lienzo.current;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)');
    let medidas = null;
    let luz = null;
    let cuadro = 0;
    let activo = true;

    const pintar = () => {
      cuadro = 0;
      if (medidas) dibujarNombre(medidas, luz);
    };
    // Varios avisos seguidos se juntan en un solo dibujo por cuadro
    const pedirDibujo = () => {
      if (!cuadro) cuadro = requestAnimationFrame(pintar);
    };
    const moverLuz = (e) => {
      if (quieto.matches) return;
      const caja = canvas.getBoundingClientRect();
      luz = { x: e.clientX - caja.left, y: e.clientY - caja.top };
      pedirDibujo();
    };
    const soltarLuz = () => {
      luz = null;
      pedirDibujo();
    };

    const alCambiarTamano = new ResizeObserver(() => {
      medidas = medirNombre(canvas, nombre);
      pedirDibujo();
    });
    // Noche y boceto son clases de <html>: al cambiar, se redibuja
    const alCambiarModo = new MutationObserver(pedirDibujo);

    async function iniciar() {
      try {
        const fuentes = await document.fonts.load("1000 100px 'Recursive Variable'", nombre);
        if (!activo || fuentes.length === 0) return;
        medidas = medirNombre(canvas, nombre);
        if (!medidas) return;
        dibujarNombre(medidas, luz);
      } catch {
        medidas = null;
        return; // queda el texto normal
      }
      alCambiarTamano.observe(canvas);
      alCambiarModo.observe(document.documentElement, { attributeFilter: ['class'] });
      setDibujado(true);
    }
    iniciar();

    canvas.addEventListener('pointermove', moverLuz);
    canvas.addEventListener('pointerleave', soltarLuz);
    return () => {
      activo = false;
      cancelAnimationFrame(cuadro);
      alCambiarTamano.disconnect();
      alCambiarModo.disconnect();
      canvas.removeEventListener('pointermove', moverLuz);
      canvas.removeEventListener('pointerleave', soltarLuz);
    };
  }, [nombre]);

  return (
    <h1 className={dibujado ? 'nombre nombre-dibujado' : 'nombre'}>
      <span className="nombre-texto">{nombre}</span>
      <span className="oculto"> {apellido}</span>
      <canvas ref={lienzo} aria-hidden="true" />
    </h1>
  );
}
