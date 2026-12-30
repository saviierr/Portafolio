/**
 * La laptop de la escena. Aquí solo están los rellenos y la pantalla: el contorno lo
 * dibuja el hilo (recorridoLaptop en recorridos.js), sobre la misma caja de 560 × 340.
 */
export default function Laptop({ ref, pantalla }) {
  return (
    <div ref={ref} className="laptop" aria-hidden="true">
      <svg viewBox="0 0 560 340">
        <rect className="laptop-tapa" x="60" y="10" width="440" height="280" rx="16" />
        <path className="laptop-base" d="M 14 302 H 546 C 546 320 528 330 506 330 H 54 C 32 330 14 320 14 302 Z" />
        <path className="laptop-muesca" d="M 232 303 H 328 C 328 309 324 312 318 312 H 242 C 236 312 232 309 232 303 Z" />
      </svg>
      <div ref={pantalla} className="laptop-pantalla"><span className="laptop-cursor" /></div>
    </div>
  );
}
