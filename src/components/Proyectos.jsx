import { piano, portafolio, prediventa } from '../data/portfolio';
import Proyecto from './Proyecto';
import VistaPiano from './vistas/VistaPiano';
import VistaPortafolio from './vistas/VistaPortafolio';
import VistaPrediventa from './vistas/VistaPrediventa';

export default function Proyectos() {
  return (
    <section id="proyectos" className="ancho">
      <h2 className="titulo">Proyectos</h2>
      <Proyecto proyecto={prediventa}>
        <VistaPrediventa plano={prediventa.plano} />
      </Proyecto>
      <Proyecto proyecto={piano} amplio>
        <VistaPiano plano={piano.plano} />
      </Proyecto>
      <Proyecto proyecto={portafolio} invertida>
        <VistaPortafolio plano={portafolio.plano} />
      </Proyecto>
    </section>
  );
}
