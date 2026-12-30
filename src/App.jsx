import Cabecera from './components/Cabecera';
import Contacto from './components/Contacto';
import Habilidades from './components/Habilidades';
import Hilo from './components/Hilo';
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
        <Contacto />
        <Hilo recorrido={recorridoPagina} />
      </main>
    </>
  );
}
