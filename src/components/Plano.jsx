import './Plano.css';

/** Las piezas técnicas de un proyecto, en orden. Solo se ve con el modo boceto. */
export default function Plano({ piezas }) {
  return (
    <ol className="plano">
      {piezas.map(({ pieza, funcion }) => (
        <li key={pieza}><strong>{pieza}</strong> {funcion}</li>
      ))}
    </ol>
  );
}
