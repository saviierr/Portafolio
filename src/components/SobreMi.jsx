import { sobreMi } from '../data/portfolio';
import './Cierre.css';

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="cierre ancho">
      <h2 className="cierre-titulo">Sobre mí</h2>
      <div className="sobre-texto">
        {sobreMi.map((texto) => <p key={texto}>{texto}</p>)}
      </div>
    </section>
  );
}
