import { personalInfo } from '../data/portfolio';
import './Pie.css';

export default function Pie() {
  const { name, lastName } = personalInfo;

  return (
    <footer className="pie invertido">
      <div className="ancho">
        <div className="pie-fila mono">
          <span>{name} {lastName}, 2026</span>
          <a href="#inicio">Volver arriba</a>
        </div>
      </div>
    </footer>
  );
}
