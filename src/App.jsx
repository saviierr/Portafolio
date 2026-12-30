import Cabecera from './components/Cabecera';
import Contacto from './components/Contacto';
import Habilidades from './components/Habilidades';
import Hilo from './components/Hilo';
import Origen from './components/Origen';
import Pie from './components/Pie';
import Portada from './components/Portada';
import Proyectos from './components/Proyectos';
import SobreMi from './components/SobreMi';
import { recorridoPagina } from './components/recorridos';

export default function App() {
  return (
    <>
      <Cabecera />
      <main>
        <Portada />
        <Proyectos />
        <Habilidades />
        <SobreMi />
        <Origen />
        <Contacto />
        <Hilo recorrido={recorridoPagina} />
      </main>
      <Pie />
    </>
  );
}
