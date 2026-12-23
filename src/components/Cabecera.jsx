import { useInterruptor } from '../hooks/useInterruptor';
import './Cabecera.css';

export default function Cabecera() {
  const [boceto, alternarBoceto] = useInterruptor('boceto');
  const [noche, alternarNoche] = useInterruptor('noche', 'noche');

  return (
    <header className="cabecera">
      <a className="cabecera-saltar btn btn-lleno" href="#proyectos">Saltar a los proyectos</a>
      <div className="cabecera-fila ancho">
        <nav className="cabecera-enlaces" aria-label="Principal">
          <a href="#proyectos">Proyectos</a>
          <a className="cabecera-extra" href="#habilidades">Habilidades</a>
          <a className="cabecera-extra" href="#sobre-mi">Sobre mí</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <button type="button" className="btn" aria-pressed={boceto} onClick={alternarBoceto}>Boceto</button>
        <button type="button" className="btn" aria-pressed={noche} onClick={alternarNoche}>Noche</button>
      </div>
    </header>
  );
}
