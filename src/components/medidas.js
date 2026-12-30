/** Caja de un elemento dentro de otro, sin contar las transformaciones. */
export function cajaEn(elemento, dentro) {
  let x = 0, y = 0;
  for (let e = elemento; e && e !== dentro; e = e.offsetParent) {
    x += e.offsetLeft + (e === elemento ? 0 : e.clientLeft);
    y += e.offsetTop + (e === elemento ? 0 : e.clientTop);
  }
  const { offsetWidth: ancho, offsetHeight: alto } = elemento;
  return { x, y, ancho, alto, derecha: x + ancho, abajo: y + alto };
}

/** Dónde termina de verdad el texto de un título, que suele ocupar menos que su caja. */
export function finDelTexto(elemento, dentro) {
  const rango = document.createRange();
  rango.selectNodeContents(elemento);
  return cajaEn(elemento, dentro).x + rango.getBoundingClientRect().width;
}

export const enCelular = () => matchMedia('(max-width: 760px)').matches;
