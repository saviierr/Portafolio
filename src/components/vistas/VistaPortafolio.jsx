import { useState } from 'react';
import antes from '../../assets/portafolio-antes.webp';
import despues from '../../assets/portafolio-despues.webp';
import Plano from '../Plano';
import './vistas.css';
import './VistaPortafolio.css';

export default function VistaPortafolio({ plano }) {
  const [corte, setCorte] = useState(50);

  return (
    <>
      <div className="marco comparador" style={{ '--corte': `${corte}%` }}>
        <img
          src={despues}
          width="1200"
          height="796"
          loading="lazy"
          alt="Versión actual: el titular «Aplicaciones web que aprenden de los datos» sobre el nombre en contorno, con piezas de pixel art y un carrusel de proyectos."
        />
        <img
          className="comparador-antes"
          src={antes}
          width="1200"
          height="796"
          loading="lazy"
          alt="Versión anterior: fondo oscuro, el nombre Savier y el dibujo de un ojo."
        />
        {/* Un control nativo: funciona con mouse, dedo y flechas del teclado */}
        <input
          type="range"
          min="0"
          max="100"
          value={corte}
          onChange={(e) => setCorte(Number(e.target.value))}
          aria-label="Comparar la versión anterior con la actual"
          aria-valuetext={`${corte} % de la versión anterior`}
        />
        <span className="comparador-linea" aria-hidden="true" />
        <Plano piezas={plano} />
      </div>
      <p className="comparador-pie">
        <span>Antes</span>
        <span>Desliza para comparar</span>
        <span>Ahora</span>
      </p>
    </>
  );
}
