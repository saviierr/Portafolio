import captura from '../../assets/prediventa.webp';
import Plano from '../Plano';
import './vistas.css';

export default function VistaPrediventa({ plano }) {
  return (
    <div className="marco">
      <img
        src={captura}
        width="1211"
        height="908"
        alt="Pantalla de predicción de PrediVenta: para panadería en la tienda 38 de Loja, el 26 de agosto de 2017, estima 638 unidades y explica qué factores mueven la cifra."
      />
      <Plano piezas={plano} />
    </div>
  );
}
