import { piano, prediventa } from '../data/portfolio';
import Proyecto from './Proyecto';
import VistaPiano from './vistas/VistaPiano';
import VistaPrediventa from './vistas/VistaPrediventa';

export default function Proyectos() {
  return (
    <section id="proyectos" className="ancho">
      <h2 className="oculto">Proyectos</h2>
      <Proyecto proyecto={prediventa}>
        <VistaPrediventa plano={prediventa.plano} />
      </Proyecto>
      <Proyecto proyecto={piano} amplio>
        <VistaPiano plano={piano.plano} />
      </Proyecto>
    </section>
  );
}
