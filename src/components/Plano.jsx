import './Plano.css';

/**
 * Las piezas técnicas de un proyecto, en orden. Solo se ve con el modo boceto.
 * Por defecto cubre la imagen; con `enFila` va debajo de la visualización.
 */
export default function Plano({ piezas, enFila = false }) {
  return (
    <ol className={enFila ? 'plano-fila' : 'plano'}>
      {piezas.map(({ pieza, funcion }) => (
        <li key={pieza}><strong>{pieza}</strong> {funcion}</li>
      ))}
    </ol>
  );
}
