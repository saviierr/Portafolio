import { useEffect, useRef } from 'react';
import antes from '../assets/portafolio-antes.webp';
import captura from '../assets/prediventa.webp';
import { sinMovimiento } from '../hooks/useAlAvanzar';
import Firma from './Firma';
import IconoPixel from './IconoPixel';
import './Carrusel.css';

const TARJETAS = [
  { id: 'prediventa', texto: 'PrediVenta', contenido: <img src={captura} width="1211" height="908" alt="" /> },
  { id: 'piano', texto: 'Piano virtual con IA', clase: 'carta-roja', contenido: <IconoPixel nombre="piano" /> },
  { id: 'portafolio', texto: 'Este portafolio', clase: 'carta-negra', contenido: <Firma /> },
  { id: 'prediventa', texto: 'PrediVenta: 45 % menos error', clase: 'carta-cifra', contenido: <><b>45 %</b><span>menos error al estimar ventas</span></> },
  { id: 'piano', texto: 'Piano virtual: 37 teclas en el aire', clase: 'carta-cifra carta-negra', contenido: <><b>37</b><span>teclas que se tocan en el aire</span></> },
  { id: 'portafolio', texto: 'Este portafolio, versión anterior', contenido: <img src={antes} width="1200" height="796" alt="" /> },
];
const TOTAL = TARJETAS.length;

/**
 * Las tarjetas van por dentro de un cilindro: la del centro queda lejos y las de los
 * lados se acercan. Se mueve con los botones, arrastrando o al enfocar una tarjeta.
 */
export default function Carrusel() {
  const pista = useRef(null);
  const estado = useRef({ lugar: 0, destino: 0, cuadro: 0, arrastre: null });

  const colocar = () => {
    const { lugar } = estado.current;
    const cartas = pista.current.children;
    const ancho = cartas[0].offsetWidth;
    const radio = ancho * 2.25;
    const paso = (ancho * 1.05) / radio;
    for (let i = 0; i < TOTAL; i++) {
      // Distancia al centro por el camino más corto: así la fila no tiene final
      const d = ((((i - lugar + TOTAL / 2) % TOTAL) + TOTAL) % TOTAL) - TOTAL / 2;
      const giro = d * paso;
      const x = radio * Math.sin(giro);
      const z = radio * (1 - Math.cos(giro));
      cartas[i].style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-giro}rad)`;
      cartas[i].style.visibility = Math.abs(d) > 2.5 ? 'hidden' : 'visible';
    }
  };

  const ir = (destino) => {
    const e = estado.current;
    e.destino = destino;
    cancelAnimationFrame(e.cuadro);
    const avanzar = () => {
      const falta = e.destino - e.lugar;
      e.lugar = sinMovimiento() || Math.abs(falta) < 0.002 ? e.destino : e.lugar + falta * 0.09;
      colocar();
      if (e.lugar !== e.destino) e.cuadro = requestAnimationFrame(avanzar);
    };
    avanzar();
  };

  useEffect(() => {
    const e = estado.current;
    if (!sinMovimiento()) e.lugar = -1.4; // entra deslizándose
    ir(0);
    const tamano = new ResizeObserver(colocar);
    tamano.observe(pista.current);
    return () => {
      cancelAnimationFrame(e.cuadro);
      tamano.disconnect();
    };
  }, []);

  const mover = (pasos) => ir(Math.round(estado.current.destino) + pasos);

  const alEnfocar = (i) => {
    if (estado.current.arrastre) return;
    const { destino } = estado.current;
    const d = ((((i - destino + TOTAL / 2) % TOTAL) + TOTAL) % TOTAL) - TOTAL / 2;
    ir(destino + d);
  };

  const alBajar = (e) => {
    if (e.button !== 0) return;
    estado.current.arrastre = { x: e.clientX, desde: estado.current.lugar, movio: false };
  };
  const alMover = (e) => {
    const { arrastre } = estado.current;
    if (!arrastre) return;
    const dx = e.clientX - arrastre.x;
    if (!arrastre.movio && Math.abs(dx) < 6) return;
    if (!arrastre.movio) e.currentTarget.setPointerCapture(e.pointerId);
    arrastre.movio = true;
    ir(arrastre.desde - dx / pista.current.children[0].offsetWidth);
  };
  const alSoltar = () => {
    const { arrastre, destino } = estado.current;
    if (arrastre?.movio) ir(Math.round(destino));
    // El clic llega después de soltar: ahí se sabe si fue un arrastre
    setTimeout(() => { estado.current.arrastre = null; });
  };

  return (
    <div className="carrusel" role="group" aria-label="Proyectos en imágenes">
      <div
        ref={pista}
        className="carrusel-pista"
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        onClickCapture={(e) => { if (estado.current.arrastre?.movio) e.preventDefault(); }}
      >
        {TARJETAS.map(({ id, texto, clase = '', contenido }, i) => (
          <a
            key={texto}
            className={`carta ${clase}`}
            href={`#${id}`}
            aria-label={texto}
            draggable="false"
            onFocus={(e) => e.currentTarget.matches(':focus-visible') && alEnfocar(i)}
          >
            {contenido}
          </a>
        ))}
      </div>
      <button type="button" className="carrusel-boton" aria-label="Anterior" onClick={() => mover(-1)}>←</button>
      <button type="button" className="carrusel-boton" aria-label="Siguiente" onClick={() => mover(1)}>→</button>
    </div>
  );
}
