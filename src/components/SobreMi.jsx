import { sobreMi } from '../data/portfolio';
import Caligrafia from './Caligrafia';
import './SobreMi.css';

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="ancho">
      <Caligrafia />
      <div className="sobre-texto">
        <h2 className="titulo aparece">Aprendo construyendo.</h2>
        {sobreMi.map((texto) => <p key={texto}>{texto}</p>)}
      </div>
    </section>
  );
}
