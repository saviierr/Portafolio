import { personalInfo } from '../data/portfolio';
import NombreTinta from './NombreTinta';
import './Portada.css';

export default function Portada() {
  const { name, lastName, tagline, situacion, github, cv } = personalInfo;

  return (
    <section className="portada ancho">
      <NombreTinta nombre={name} apellido={lastName} />
      <div className="portada-texto">
        <div>
          <p className="portada-nombre">{name} {lastName}</p>
          <p className="portada-frase">{tagline}</p>
          <p className="portada-situacion">{situacion}</p>
        </div>
        <div className="portada-acciones">
          <a className="btn btn-lleno" href="#proyectos">Ver proyectos</a>
          {cv && <a className="btn" href={cv} download>Descargar CV</a>}
          {github && <a className="btn" href={github}>GitHub</a>}
        </div>
      </div>
    </section>
  );
}
