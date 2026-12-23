import { personalInfo } from '../data/portfolio';
import NombreTinta from './NombreTinta';
import './Portada.css';

export default function Portada() {
  const { name, lastName, tagline, github } = personalInfo;

  return (
    <section className="portada ancho">
      <NombreTinta nombre={name} apellido={lastName} />
      <div className="portada-texto">
        <div>
          <p className="portada-frase">{tagline}</p>
          <p className="portada-ayuda">El botón Boceto, arriba, muestra cómo está hecho cada proyecto.</p>
        </div>
        <div className="portada-acciones">
          <a className="btn btn-lleno" href="#proyectos">Ver proyectos</a>
          {github && <a className="btn" href={github}>GitHub</a>}
        </div>
      </div>
    </section>
  );
}
