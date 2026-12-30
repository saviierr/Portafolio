import { useEffect, useRef } from 'react';
import { entre, sinMovimiento } from '../hooks/useAlAvanzar';
import { CABLES, crearFigura } from './figuras';
import Laptop from './Laptop';
import { cajaEn } from './medidas';
import { crearTrazo } from './pluma';
import { estilo, lineaDeEntrada, recorridoLaptop, recorridoSalida } from './recorridos';
import './Origen.css';

const PALABRAS = ['Ideas', 'Proyectos', 'Sistemas'];

/**
 * El guion, en pantallas de scroll desde que la escena queda fija. Tiene que terminar
 * en FIN, que es el alto de la sección en Origen.css menos una pantalla.
 */
const FIN = 2.7;
const LAPTOP = [-0.5, 0.1];
const ENCENDER = [0.05, 0.16];
const FORMAS = [[0.14, 0.5], [0.72, 1.06], [1.26, 1.6]]; // cuándo se forma cada figura
const ACERCAR = [1.8, 2.36];
const CONTACTO = [2.32, 2.6];

const INERCIA = 110; // ms: suaviza los saltos de la rueda del ratón
const suave = (x) => x * x * (3 - 2 * x);
const frena = (x) => 1 - (1 - x) ** 3;

const largoDe = (d) => {
  const ruta = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  ruta.setAttribute('d', d);
  return ruta.getTotalLength();
};

/**
 * Una idea sale de la laptop, se vuelve proyecto y después sistema. Al seguir bajando se
 * entra en la pantalla, que se convierte en el fondo de Contacto. Todo depende del scroll:
 * avanza, retrocede y se detiene con la persona. En reposo no se ejecuta nada.
 */
export default function Origen() {
  const seccion = useRef(null);
  const fijo = useRef(null);
  const camara = useRef(null);
  const trazos = useRef(null);
  const palabras = useRef(null);
  const hoja = useRef(null);
  const figura = useRef(null);
  const laptop = useRef(null);
  const pantalla = useRef(null);
  const entrada = useRef(null);

  useEffect(() => {
    const contacto = seccion.current.nextElementSibling;
    const nombres = [...palabras.current.children];
    const dibujo = crearFigura(figura.current);
    let contorno, llega, salida, vidrio, semilla, escala, alto, ancho, cajas;
    let va = null, cuadro = 0, antes = 0, cerca = false;

    const pintar = (s) => {
      const quieto = sinMovimiento();
      const traza = entre(s, ...LAPTOP);
      contorno.hasta(llega * suave(entre(traza, 0, 0.35)) + (contorno.largo - llega) * suave(entre(traza, 0.35, 1)));
      laptop.current.style.opacity = entre(traza, 0.75, 1);
      pantalla.current.style.transform = `scale(1, ${Math.max(0.015, suave(entre(s, ...ENCENDER)))})`;

      const formas = FORMAS.map(([a, b]) => entre(s, a, b));
      const etapa = formas[0] + formas[1] + formas[2];
      dibujo.pintar(etapa, semilla, escala);
      salida.hasta(salida.largo * frena(entre(formas[0], 0, 0.6)));
      hoja.current.toggleAttribute('data-conectado', etapa === 3 && s < ACERCAR[0] + 0.1);

      // Cada palabra sube desde la pantalla y se va cuando llega la siguiente
      nombres.forEach((nombre, i) => {
        const sube = frena(entre(formas[i], 0.1, 0.9));
        const sale = i < 2 ? suave(entre(formas[i + 1], 0, 0.3)) : 0;
        const { x, y } = cajas[i];
        nombre.style.transform = `translate(${(vidrio.x - x) * (1 - sube)}px, ${(vidrio.y - y) * (1 - sube) - sale * 36}px) scale(${0.12 + 0.88 * sube})`;
        nombre.style.opacity = entre(sube, 0.45, 0.9) * (1 - sale);
      });

      // La cámara entra en la pantalla. El acercamiento es parejo porque la escala es exponencial
      const cerca01 = quieto ? 0 : suave(entre(s, ...ACERCAR));
      const tope = Math.max(ancho / vidrio.ancho, alto / vidrio.alto) * 1.12;
      const k = tope ** cerca01, parte = (k - 1) / (tope - 1);
      const dx = (ancho / 2 - vidrio.x) * parte, dy = (alto / 2 - vidrio.y) * parte;
      camara.current.style.transformOrigin = `${vidrio.x}px ${vidrio.y}px`;
      camara.current.style.transform = k > 1 ? `translate(${dx}px, ${dy}px) scale(${k})` : '';
      const fuera = 1 - entre(cerca01, 0.05, 0.45);
      palabras.current.style.opacity = hoja.current.style.opacity = fuera;
      trazos.current.lastChild.style.opacity = fuera;
      trazos.current.style.opacity = 1 - entre(cerca01, 0.6, 0.95);
      pantalla.current.firstChild.style.opacity = fuera;

      // Dentro ya es Contacto: su hilo entra por arriba y el texto aparece
      const llegada = quieto ? 1 : entre(s, ...CONTACTO);
      // baja solo hasta donde empieza Contacto, que ya trae el resto
      entrada.current.style.transform = `scale(1, ${quieto ? 0 : entre(s, CONTACTO[0] - 0.04, CONTACTO[0] + 0.08) * (FIN - s)})`;
      contacto.style.opacity = llegada;
      contacto.style.pointerEvents = llegada < 0.5 ? 'none' : '';
    };

    const meta = () => (sinMovimiento() ? FORMAS[2][1] : Math.min(FIN, Math.max(LAPTOP[0], -seccion.current.getBoundingClientRect().top / alto)));
    const seguir = (ahora) => {
      const ms = antes ? Math.min(ahora - antes, 50) : 8;
      antes = ahora;
      const destino = meta();
      // Lejos (un enlace del menú) no tiene sentido pasar por toda la escena
      if (va === null || sinMovimiento() || Math.abs(destino - va) > 1.2) va = destino;
      va += (destino - va) * (1 - Math.exp(-ms / INERCIA));
      if (Math.abs(destino - va) < 0.0008) va = destino;
      pintar(va);
      cuadro = va !== destino ? requestAnimationFrame(seguir) : 0;
    };
    const pedir = () => {
      if (cuadro || !cerca) return;
      antes = 0;
      cuadro = requestAnimationFrame(seguir);
    };

    const medir = () => {
      const base = camara.current;
      ancho = base.offsetWidth;
      alto = base.offsetHeight;
      const centro = (c) => ({ ...c, x: c.x + c.ancho / 2, y: c.y + c.alto / 2 });
      const caja = cajaEn(laptop.current, base);
      vidrio = centro(cajaEn(pantalla.current, base));
      cajas = nombres.map((n) => centro(cajaEn(n, base)));
      const h = centro(cajaEn(hoja.current, base));
      escala = Math.min(h.ancho / 400, h.alto / 300); // el dibujo va centrado en su hoja
      semilla = [(vidrio.x - h.x) / escala + 200, (vidrio.y - h.y) / escala + 150];

      const util = Math.min(ancho - 40, 1232), izq = (ancho - util) / 2;
      const recorrido = recorridoLaptop(caja, { izq, der: izq + util });
      const trazo = estilo();
      trazos.current.replaceChildren();
      contorno = crearTrazo(trazos.current, recorrido.ruta, { ...trazo, fino: trazo.fino + 0.5 });
      llega = largoDe(recorrido.llega);
      salida = crearTrazo(trazos.current, recorridoSalida(vidrio, { x: h.x, y: h.y + 103 * escala }), { ...trazo, grueso: 2 });
      entrada.current.style.left = `${lineaDeEntrada(izq, util)}px`;
      va = meta();
      pintar(va);
    };

    const tamano = new ResizeObserver(medir);
    for (const e of [camara.current, laptop.current, hoja.current, palabras.current]) tamano.observe(e);
    medir();
    const vista = new IntersectionObserver(([e]) => {
      cerca = e.isIntersecting;
      if (cerca) pedir();
      else if (va !== null) pintar(va = meta()); // queda bien puesta aunque se haya pasado de golpe
    }, { rootMargin: '60% 0px' });
    vista.observe(seccion.current);
    const quieto = matchMedia('(prefers-reduced-motion: reduce)');
    quieto.addEventListener('change', medir);
    addEventListener('scroll', pedir, { passive: true });
    const svg = figura.current;

    return () => {
      cancelAnimationFrame(cuadro);
      tamano.disconnect();
      vista.disconnect();
      quieto.removeEventListener('change', medir);
      removeEventListener('scroll', pedir);
      svg.querySelectorAll('path').forEach((e) => e.remove());
      contacto.style.opacity = contacto.style.pointerEvents = '';
    };
  }, []);

  return (
    <section ref={seccion} className="origen" aria-labelledby="origen-titulo">
      <div ref={fijo} className="origen-fijo">
        <h2 id="origen-titulo" className="titulo">Ideas, proyectos y sistemas</h2>
        <div ref={camara} className="origen-camara" aria-hidden="true">
          <svg ref={trazos} className="origen-trazos" />
          <div ref={palabras} className="origen-palabras">
            {PALABRAS.map((palabra) => <span key={palabra}>{palabra}</span>)}
          </div>
          <div ref={hoja} className="origen-hoja">
            <svg ref={figura} viewBox="0 0 400 300">
              {CABLES.map((d) => <circle key={d} className="origen-dato" r="4.5" style={{ offsetPath: `path("${d}")` }} />)}
            </svg>
          </div>
          <Laptop ref={laptop} pantalla={pantalla} />
        </div>
        <span ref={entrada} className="origen-entrada" aria-hidden="true" />
      </div>
    </section>
  );
}
