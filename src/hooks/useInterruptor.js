import { useEffect, useState } from 'react';

function leer(clave) {
  try {
    return localStorage.getItem(clave) === 'si';
  } catch {
    return false; // el navegador puede bloquear el almacenamiento
  }
}

/**
 * Enciende o apaga una clase en <html>.
 * Con `clave`, recuerda la elección en la próxima visita.
 */
export function useInterruptor(clase, clave) {
  const [activo, setActivo] = useState(() => (clave ? leer(clave) : false));

  useEffect(() => {
    document.documentElement.classList.toggle(clase, activo);
    if (!clave) return;
    try {
      localStorage.setItem(clave, activo ? 'si' : 'no');
    } catch {
      // sin almacenamiento, el botón funciona igual pero no se recuerda
    }
  }, [clase, clave, activo]);

  return [activo, () => setActivo((valor) => !valor)];
}
