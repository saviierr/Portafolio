import { personalInfo } from '../data/portfolio';
import Carrusel from './Carrusel';
import IconoPixel from './IconoPixel';
import './Portada.css';

export default function Portada() {
  const { name, titular, presentacion, cv } = personalInfo;

  return (
    <section id="inicio" className="portada">
      <div className="portada-texto">
        <span className="portada-fondo" aria-hidden="true">{name.toUpperCase()}</span>
        <IconoPixel nombre="caja" className="portada-pieza" />
        <IconoPixel nombre="lapiz" className="portada-pieza" />
        <IconoPixel nombre="piano" className="portada-pieza" />
        <h1>{titular}</h1>
        <p>{presentacion}</p>
        <div className="portada-acciones">
          <a className="btn btn-lleno" href="#proyectos">Ver proyectos</a>
          {cv && <a className="btn" href={cv} download>Descargar CV</a>}
        </div>
      </div>
      <Carrusel />
    </section>
  );
}
