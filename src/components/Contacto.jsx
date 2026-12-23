import { useState } from 'react';
import { personalInfo } from '../data/portfolio';
import './Cierre.css';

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
    <section id="contacto" className="cierre ancho">
      <h2 className="cierre-titulo">Contacto</h2>
      <div>
        <p className="contacto-frase">Escríbeme sobre prácticas, empleo o proyectos.</p>
        {email && <a className="contacto-correo" href={`mailto:${email}`}>{email}</a>}
        <div className="contacto-acciones">
          {email && <button type="button" className="btn btn-lleno" onClick={copiar}>Copiar correo</button>}
          {cv && <a className="btn" href={cv} download>Descargar CV</a>}
          {github && <a className="btn" href={github}>GitHub</a>}
        </div>
        <p className="contacto-aviso" role="status">{aviso}</p>
      </div>
    </section>
  );
}
