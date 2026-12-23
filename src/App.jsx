import Cabecera from './components/Cabecera';
import Contacto from './components/Contacto';
import Portada from './components/Portada';
import Proyectos from './components/Proyectos';
import SobreMi from './components/SobreMi';

export default function App() {
  return (
    <>
      <Cabecera />
      <main>
        <Portada />
        <Proyectos />
        <SobreMi />
        <Contacto />
      </main>
    </>
  );
}
