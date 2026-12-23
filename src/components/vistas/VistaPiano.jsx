import { useEffect, useRef, useState } from 'react';
import Plano from '../Plano';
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

export default function VistaPiano({ plano }) {
  const [marcadas, setMarcadas] = useState([]);
  const [enfocada, setEnfocada] = useState(0);
  const teclas = useRef([]);
  const esperas = useRef({});
  const conPuntero = useRef(false);

  useEffect(() => {
    const pendientes = esperas.current;
    return () => Object.values(pendientes).forEach(clearTimeout);
  }, []);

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
    if (!conPuntero.current) tocar(i);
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
    if (i >= 0) tocar(i);
  };

  return (
    <>
      <p className="piano-ayuda">
        Toca una tecla<span className="piano-letras"> y sigue con las letras que ves en cada una</span>.
        Esta muestra es una de las tres octavas, sin cámaras ni IA.
      </p>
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
      <Plano piezas={plano} enFila />
    </>
  );
}
