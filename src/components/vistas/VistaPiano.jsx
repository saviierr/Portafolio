import { useEffect, useRef, useState } from 'react';
import Plano from '../Plano';
import Mano from './Mano';
import { tocarNota } from './sonido';
import './VistaPiano.css';

// La octava más aguda del programa original: de C4 a C5.
// `blanca` es la posición de la tecla; las negras van en el borde entre dos blancas.
const NOTAS = [
  { nota: 'Do', hz: 261.63, letra: 'A', blanca: 0 },
  { nota: 'Do sostenido', hz: 277.18, letra: 'W', borde: 1 },
  { nota: 'Re', hz: 293.66, letra: 'S', blanca: 1 },
  { nota: 'Re sostenido', hz: 311.13, letra: 'E', borde: 2 },
  { nota: 'Mi', hz: 329.63, letra: 'D', blanca: 2 },
  { nota: 'Fa', hz: 349.23, letra: 'F', blanca: 3 },
  { nota: 'Fa sostenido', hz: 369.99, letra: 'T', borde: 4 },
  { nota: 'Sol', hz: 392.0, letra: 'G', blanca: 4 },
  { nota: 'Sol sostenido', hz: 415.3, letra: 'Y', borde: 5 },
  { nota: 'La', hz: 440.0, letra: 'H', blanca: 5 },
  { nota: 'La sostenido', hz: 466.16, letra: 'U', borde: 6 },
  { nota: 'Si', hz: 493.88, letra: 'J', blanca: 6 },
  { nota: 'Do agudo', hz: 523.25, letra: 'K', blanca: 7 },
];
const MARCADA_MS = 260;

// La escena mide 640 × 480, como la imagen de cada cámara
const TECLADO_X = 170;
const ANCHO_BLANCA = 55;
// Distancias en cm: el dedo en el aire, al tocar y desde dónde suena
const EN_EL_AIRE = 60;
const AL_TOCAR = 71;
const SUENA = 68.5;
// Cuánto se corre el dedo entre una cámara y la otra: 14,21 cm de separación
const corrimiento = (cm) => (702 * 14.21) / cm;

const lugarDe = ({ blanca, borde }) => ({
  x: TECLADO_X + ANCHO_BLANCA * (borde ?? blanca + 0.5),
  y: borde ? 165 : 235,
});

export default function VistaPiano({ plano }) {
  const [marcadas, setMarcadas] = useState([]);
  const [enfocada, setEnfocada] = useState(0);
  const [dedo, setDedo] = useState(lugarDe(NOTAS[7]));
  const escena = useRef(null);
  const teclas = useRef([]);
  const esperas = useRef({});
  const conPuntero = useRef(false);

  useEffect(() => {
    const pendientes = esperas.current;
    return () => Object.values(pendientes).forEach(clearTimeout);
  }, []);

  // Lleva la punta del dedo a donde está el puntero
  const seguir = (e) => {
    const caja = escena.current.getBoundingClientRect();
    setDedo({
      x: ((e.clientX - caja.left) / caja.width) * 640,
      y: ((e.clientY - caja.top) / caja.height) * 480,
    });
  };

  const tocar = (i) => {
    tocarNota(NOTAS[i].hz);
    setMarcadas((antes) => (antes.includes(i) ? antes : [...antes, i]));
    clearTimeout(esperas.current[i]);
    esperas.current[i] = setTimeout(
      () => setMarcadas((antes) => antes.filter((n) => n !== i)),
      MARCADA_MS,
    );
  };

  const alBajarPuntero = (e, i) => {
    if (e.button !== 0) return;
    conPuntero.current = true;
    e.currentTarget.focus({ preventScroll: true }); // Safari no enfoca botones al hacer clic
    tocar(i);
  };

  // Enter, espacio y lectores de pantalla llegan como clic sin puntero previo
  const alHacerClic = (i) => {
    if (!conPuntero.current) {
      setDedo(lugarDe(NOTAS[i]));
      tocar(i);
    }
    conPuntero.current = false;
  };

  // Solo escucha cuando el foco está en el piano, para no sonar por accidente
  const alPulsarLetra = (e) => {
    conPuntero.current = false;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (paso) {
      e.preventDefault();
      const destino = Math.min(Math.max(enfocada + paso, 0), NOTAS.length - 1);
      teclas.current[destino].focus();
      return;
    }
    if (e.repeat) return;
    const i = NOTAS.findIndex((n) => n.letra === e.key.toUpperCase());
    if (i >= 0) {
      setDedo(lugarDe(NOTAS[i]));
      tocar(i);
    }
  };

  const distancia = marcadas.length > 0 ? AL_TOCAR : EN_EL_AIRE;

  return (
    <>
      <p className="piano-ayuda">
        Toca una tecla en el aire<span className="piano-letras"> o usa las letras</span>. El dedo se
        aleja de las cámaras y, al cruzar el teclado, suena. Es una simulación de una octava: aquí
        no se usa tu cámara.
      </p>
      <div className="camaras">
        <figure>
          <div className="camara">
            <div className="escena" ref={escena} onPointerMove={seguir} onPointerDown={seguir}>
              <div className="piano" role="group" aria-label="Piano de una octava" onKeyDown={alPulsarLetra}>
                {NOTAS.map(({ nota, letra, blanca, borde }, i) => {
                  const negra = borde !== undefined;
                  const clases = ['tecla', negra && 'tecla-negra', marcadas.includes(i) && 'tecla-marcada'];
                  return (
                    <button
                      key={letra}
                      ref={(el) => { teclas.current[i] = el; }}
                      type="button"
                      className={clases.filter(Boolean).join(' ')}
                      style={{ '--lugar': negra ? borde : blanca }}
                      aria-label={`${nota}, letra ${letra}`}
                      tabIndex={i === enfocada ? 0 : -1}
                      onFocus={() => setEnfocada(i)}
                      onPointerDown={(e) => alBajarPuntero(e, i)}
                      onClick={() => alHacerClic(i)}
                    >
                      {!negra && <span>{nota.split(' ')[0]}</span>}
                      <span className="tecla-letra">{letra}</span>
                    </button>
                  );
                })}
              </div>
              <Mano {...dedo} distancia={distancia} />
            </div>
          </div>
          <figcaption>Cámara izquierda</figcaption>
        </figure>
        <figure>
          <div className="camara">
            <div className="escena">
              <Mano x={dedo.x - corrimiento(distancia)} y={dedo.y} distancia={distancia} />
            </div>
          </div>
          <figcaption>Cámara derecha: ve el mismo dedo en otro lugar</figcaption>
        </figure>
      </div>
      <div className="distancia" aria-hidden="true">
        <span>Distancia del dedo: {distancia} cm</span>
        <span className="distancia-regla">
          <span className="distancia-limite" style={{ '--en': (SUENA - 50) / 25 }} />
          <span className="distancia-dedo" style={{ '--en': (distancia - 50) / 25 }} />
        </span>
        <span>Suena desde {String(SUENA).replace('.', ',')} cm</span>
      </div>
      <Plano piezas={plano} enFila />
    </>
  );
}
