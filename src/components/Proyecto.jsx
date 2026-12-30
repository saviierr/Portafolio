import { useId, useState } from 'react';
import IconoPixel from './IconoPixel';
import './Proyecto.css';

/**
 * Carpeta común de un proyecto. En escritorio la visualización (children) va a la
 * izquierda; con `invertida`, a la derecha; con `amplio`, a todo el ancho.
 */
export default function Proyecto({ proyecto, amplio = false, invertida = false, children }) {
  const { id, nombre, icono, estado, resumen, cifras, ficha, stack, enlaces, aviso } = proyecto;
  const [abierto, setAbierto] = useState(false);
  const [boceto, setBoceto] = useState(false);
  const idCaso = useId();
  const clases = [
    'proyecto',
    amplio && 'proyecto-amplio',
    invertida && 'proyecto-invertida',
    boceto && 'boceto',
  ];

  return (
    <article id={id} className={clases.filter(Boolean).join(' ')}>
      <p className="proyecto-pestana">
        <span className="proyecto-icono"><IconoPixel nombre={icono} /></span>
        <span className="mono">{estado}</span>
      </p>
      <div className="proyecto-panel">
        <div className="proyecto-cabecera aparece">
          <h3 className="proyecto-nombre">{nombre}</h3>
          <p className="proyecto-resumen">{resumen}</p>
          {enlaces.length > 0 && (
            <div className="proyecto-enlaces">
              {enlaces.map(({ texto, url }, i) => (
                <a key={url} className={i === 0 ? 'btn btn-lleno' : 'btn'} href={url}>{texto}</a>
              ))}
            </div>
          )}
          {aviso && <p className="proyecto-aviso">{aviso}</p>}
        </div>
        <div className="proyecto-vista">{children}</div>
        <dl className="proyecto-cifras aparece">
          {cifras.map(({ valor, texto }) => (
            <div key={texto}>
              <dt>{texto}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
        <div className="proyecto-acciones">
          <button
            type="button"
            className="btn"
            aria-expanded={abierto}
            aria-controls={idCaso}
            onClick={() => setAbierto(!abierto)}
          >
            {abierto ? 'Cerrar el caso' : 'Leer el caso'}
          </button>
          <button type="button" className="btn" aria-pressed={boceto} onClick={() => setBoceto(!boceto)}>
            Ver cómo está hecho
          </button>
        </div>
        <div id={idCaso} className="proyecto-caso" hidden={!abierto}>
          <dl className="proyecto-ficha">
            {ficha.map(({ titulo, texto }) => (
              <div key={titulo}>
                <dt>{titulo}</dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>
          <h4>Tecnologías y para qué las usé</h4>
          <dl className="proyecto-stack">
            {stack.map(({ nombre: tecnologia, uso }) => (
              <div key={tecnologia}>
                <dt>{tecnologia}</dt>
                <dd>{uso}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
