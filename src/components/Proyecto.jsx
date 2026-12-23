import './Proyecto.css';

/** Ficha común: a un lado la visualización (children), al otro los datos. */
export default function Proyecto({ proyecto, children }) {
  const { nombre, estado, ficha, enlaces, aviso } = proyecto;

  return (
    <article className="proyecto">
      <div className="proyecto-vista">{children}</div>
      <div>
        <h3 className="proyecto-nombre">{nombre}</h3>
        <p className="proyecto-estado">{estado}</p>
        <dl className="proyecto-ficha">
          {ficha.map(({ titulo, texto }) => (
            <div key={titulo}>
              <dt>{titulo}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
        <div className="proyecto-enlaces">
          {enlaces.map(({ texto, url }, i) => (
            <a key={url} className={i === 0 ? 'btn btn-lleno' : 'btn'} href={url}>{texto}</a>
          ))}
        </div>
        {aviso && <p className="proyecto-aviso">{aviso}</p>}
      </div>
    </article>
  );
}
