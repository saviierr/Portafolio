import './Proyecto.css';

/**
 * Ficha común de un proyecto. La visualización (children) va a un lado;
 * con `amplio` ocupa todo el ancho, debajo de los datos.
 */
export default function Proyecto({ proyecto, amplio = false, children }) {
  const { nombre, estado, ficha, stack, enlaces, aviso } = proyecto;

  return (
    <article className={amplio ? 'proyecto proyecto-amplio' : 'proyecto'}>
      {!amplio && <div>{children}</div>}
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
        {enlaces.length > 0 && (
          <div className="proyecto-enlaces">
            {enlaces.map(({ texto, url }, i) => (
              <a key={url} className={i === 0 ? 'btn btn-lleno' : 'btn'} href={url}>{texto}</a>
            ))}
          </div>
        )}
        {aviso && <p className="proyecto-aviso">{aviso}</p>}
      </div>
      <div className="proyecto-stack">
        <h4>Tecnologías y para qué las usé</h4>
        <dl>
          {stack.map(({ nombre: tecnologia, uso }) => (
            <div key={tecnologia}>
              <dt>{tecnologia}</dt>
              <dd>{uso}</dd>
            </div>
          ))}
        </dl>
      </div>
      {amplio && <div>{children}</div>}
    </article>
  );
}
