import { habilidades } from '../data/portfolio';
import './Cierre.css';
import './Habilidades.css';

export default function Habilidades() {
  return (
    <section id="habilidades" className="cierre ancho">
      <h2 className="cierre-titulo">Habilidades</h2>
      <div className="habilidades">
        {habilidades.map(({ grupo, lista }) => (
          <div key={grupo}>
            <h3>{grupo}</h3>
            <dl>
              {lista.map(({ nombre, uso }) => (
                <div key={nombre}>
                  <dt>{nombre}</dt>
                  <dd>{uso}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
