import { piano, portafolio, prediventa } from '../data/portfolio';
import Proyecto from './Proyecto';
import VistaPiano from './vistas/VistaPiano';
import VistaPortafolio from './vistas/VistaPortafolio';
import VistaPrediventa from './vistas/VistaPrediventa';

export default function Proyectos() {
  return (
    <section id="proyectos" className="ancho">
      <h2 className="oculto">Proyectos</h2>
      <p className="proyectos-ayuda">El botón Boceto, arriba, dibuja cómo está hecho cada proyecto.</p>
      <Proyecto proyecto={prediventa}>
        <VistaPrediventa plano={prediventa.plano} />
      </Proyecto>
      <Proyecto proyecto={piano} amplio>
        <VistaPiano plano={piano.plano} />
      </Proyecto>
      <Proyecto proyecto={portafolio}>
        <VistaPortafolio plano={portafolio.plano} />
      </Proyecto>
    </section>
  );
}
