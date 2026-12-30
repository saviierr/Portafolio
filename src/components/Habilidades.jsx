import { habilidades } from '../data/portfolio';
import './Habilidades.css';

export default function Habilidades() {
  return (
    <section id="habilidades" className="ancho">
      <h2 className="titulo aparece">Lo que sé usar, y dónde lo usé.</h2>
      {habilidades.map(({ grupo, lista }) => (
        <div key={grupo} className="habilidades-grupo">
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
    </section>
  );
}
