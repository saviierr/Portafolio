let contexto = null;
let salida = null;

// El navegador solo permite sonido después de un gesto, por eso se crea al tocar
function preparar() {
  if (!contexto) {
    contexto = new AudioContext();
    salida = contexto.createDynamicsCompressor(); // evita que sature con varias notas
    salida.connect(contexto.destination);
  }
  contexto.resume();
}

const ARMONICOS = [
  { multiplo: 1, volumen: 1 },
  { multiplo: 2, volumen: 0.35 },
  { multiplo: 3, volumen: 0.12 },
];

export function tocarNota(frecuencia) {
  try {
    preparar();
  } catch {
    return; // sin audio, la tecla se marca igual
  }
  const ahora = contexto.currentTime;
  const volumen = contexto.createGain();
  // Golpe rápido y caída lenta, como una cuerda de piano
  volumen.gain.setValueAtTime(0.0001, ahora);
  volumen.gain.exponentialRampToValueAtTime(0.22, ahora + 0.01);
  volumen.gain.exponentialRampToValueAtTime(0.0001, ahora + 1.1);
  volumen.connect(salida);

  for (const armonico of ARMONICOS) {
    const oscilador = contexto.createOscillator();
    const nivel = contexto.createGain();
    oscilador.type = 'triangle';
    oscilador.frequency.value = frecuencia * armonico.multiplo;
    nivel.gain.value = armonico.volumen;
    oscilador.connect(nivel).connect(volumen);
    oscilador.start(ahora);
    oscilador.stop(ahora + 1.15);
  }
}
