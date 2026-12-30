import { useEffect, useRef } from 'react';
import { useInterruptor } from '../hooks/useInterruptor';
import { personalInfo } from '../data/portfolio';
import IconoPixel from './IconoPixel';
import './Cabecera.css';

export default function Cabecera() {
  const [noche, alternarNoche] = useInterruptor('noche', 'noche');
  const cabecera = useRef(null);

  // En celular se aparta al bajar, para no tapar el texto, y vuelve al subir (ver Cabecera.css)
  useEffect(() => {
    let antes = scrollY;
    const alDesplazar = () => {
      if (Math.abs(scrollY - antes) < 8) return;
      cabecera.current.toggleAttribute('data-aparte', scrollY > antes && scrollY > 80);
      antes = scrollY;
    };
    addEventListener('scroll', alDesplazar, { passive: true });
    return () => removeEventListener('scroll', alDesplazar);
  }, []);

  return (
    <header ref={cabecera} className="cabecera">
      <a className="cabecera-saltar btn btn-lleno" href="#proyectos">Saltar a los proyectos</a>
      <div className="cabecera-fila ancho">
        <a className="cabecera-nombre vidrio" href="#inicio">{personalInfo.name}<span> Torres</span></a>
        <div className="cabecera-menu vidrio">
          <nav aria-label="Principal">
            <a href="#proyectos">Proyectos</a>
            <a className="cabecera-extra" href="#habilidades">Habilidades</a>
            <a className="cabecera-extra" href="#sobre-mi">Sobre mí</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <button type="button" aria-pressed={noche} aria-label="Modo noche" onClick={alternarNoche}>
            <IconoPixel nombre={noche ? 'luna' : 'sol'} />
          </button>
        </div>
      </div>
    </header>
  );
}
