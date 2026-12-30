import { useState } from 'react';
import { personalInfo } from '../data/portfolio';
import Hilo from './Hilo';
import IconoPixel from './IconoPixel';
import { recorridoContacto } from './recorridos';
import './Contacto.css';

export default function Contacto() {
  const { email, github, cv } = personalInfo;
  const [aviso, setAviso] = useState('');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setAviso('Correo copiado.');
    } catch {
      setAviso('No se pudo copiar. Selecciona el correo y cópialo a mano.');
    }
  }

  return (
    <section id="contacto" className="contacto invertido">
      <Hilo recorrido={recorridoContacto} espera={0.32} />
      <div className="ancho">
        <p className="contacto-etiqueta mono">Contacto</p>
        <h2 className="contacto-titulo">¿Tienes una idea? Hablemos.</h2>
        <p className="contacto-frase">Estoy disponible para prácticas, empleo y nuevos proyectos.</p>
        <ul className="contacto-canales">
          {email && (
            <li className="contacto-principal">
              <a href={`mailto:${email}`}>
                <IconoPixel nombre="correo" />
                <span><strong>Correo</strong><span>{email}</span></span>
              </a>
            </li>
          )}
          {cv && (
            <li>
              <a href={cv} download>
                <IconoPixel nombre="documento" />
                <span><strong>Descargar CV</strong><span>PDF</span></span>
              </a>
            </li>
          )}
          {github && (
            <li>
              <a href={github}>
                <IconoPixel nombre="codigo" />
                <span><strong>GitHub</strong><span>{github.split('/').filter(Boolean).pop()}</span></span>
              </a>
            </li>
          )}
        </ul>
        {email && <button type="button" className="btn" onClick={copiar}>Copiar correo</button>}
        <p className="contacto-aviso" role="status">{aviso}</p>
      </div>
    </section>
  );
}
