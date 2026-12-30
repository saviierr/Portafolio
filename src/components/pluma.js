/**
 * La pluma del hilo caligráfico: arma una ruta con curvas suaves y la dibuja en SVG
 * como una cinta de ancho variable, fina al subir y gruesa al bajar.
 */
const RAD = Math.PI / 180;

/** Ruta por puntos con dirección (en grados: 0 derecha, 90 abajo). */
export class Ruta {
  constructor(x, y, angulo) {
    this.d = `M ${x} ${y}`;
    this.fin = { x, y, angulo };
    this.marcas = [];
  }

  /** Curva hasta un punto. `tension` alarga o acorta la curva; 1 da un arco redondo. */
  a(x, y, angulo, tension = 1) {
    const { fin } = this;
    const tira = Math.hypot(x - fin.x, y - fin.y) * 0.39 * tension;
    const n = (v) => v.toFixed(1);
    this.d += ` C ${n(fin.x + Math.cos(fin.angulo * RAD) * tira)} ${n(fin.y + Math.sin(fin.angulo * RAD) * tira)} `
      + `${n(x - Math.cos(angulo * RAD) * tira)} ${n(y - Math.sin(angulo * RAD) * tira)} ${n(x)} ${n(y)}`;
    this.fin = { x, y, angulo };
    return this;
  }

  /** Recorre un óvalo desde el grado `desde`, `giro` grados (negativo: al revés). */
  ovalo(cx, cy, rx, ry, desde, giro, inclina = 0, tension = 1) {
    const pasos = Math.max(1, Math.round(Math.abs(giro) / 90));
    const signo = Math.sign(giro);
    const [c, s] = [Math.cos(inclina * RAD), Math.sin(inclina * RAD)];
    for (let i = 0; i <= pasos; i++) {
      const t = (desde + (giro * i) / pasos) * RAD;
      const [x, y] = [rx * Math.cos(t), ry * Math.sin(t)];
      const [vx, vy] = [-rx * Math.sin(t) * signo, ry * Math.cos(t) * signo];
      const angulo = Math.atan2(vx * s + vy * c, vx * c - vy * s) / RAD;
      const [px, py] = [cx + x * c - y * s, cy + x * s + y * c];
      if (i === 0) this.a(px, py, angulo, tension);
      else this.arco(px, py, angulo, rx, ry, vx, vy, c, s, t - (signo * Math.PI) / 2, signo);
    }
    return this;
  }

  // Cuarto de óvalo exacto, para que los bucles no se vean aplastados
  arco(x, y, angulo, rx, ry, vx, vy, c, s, antes, signo) {
    const k = 0.5523;
    const [ax, ay] = [-rx * Math.sin(antes) * signo * k, ry * Math.cos(antes) * signo * k];
    const n = (v) => v.toFixed(1);
    this.d += ` C ${n(this.fin.x + ax * c - ay * s)} ${n(this.fin.y + ax * s + ay * c)} `
      + `${n(x - (vx * c - vy * s) * k)} ${n(y - (vx * s + vy * c) * k)} ${n(x)} ${n(y)}`;
    this.fin = { x, y, angulo };
  }

  /** Deja aquí un adorno: 'cuentas' o 'estrella'. */
  marca(tipo, tamano) {
    this.marcas.push({ tipo, tamano, ...this.fin });
    return this;
  }
}

const SVG = 'http://www.w3.org/2000/svg';
const crear = (nombre, padre, atributos) => {
  const e = document.createElementNS(SVG, nombre);
  for (const clave in atributos) e.setAttribute(clave, atributos[clave]);
  padre?.append(e);
  return e;
};
const PASO = 5, TROZO = 40; // puntos cada 5 px, en trozos de 200 px

function medirCinta(d, { fino, grueso, ritmo = 460 }) {
  const ruta = crear('path', null, { d });
  const largo = ruta.getTotalLength();
  const n = Math.max(4, Math.ceil(largo / PASO));
  const base = Array.from({ length: n + 1 }, (_, i) => ruta.getPointAtLength((largo * i) / n));
  const lados = base.map((p, i) => {
    const a = base[Math.max(0, i - 1)], b = base[Math.min(n, i + 1)];
    const h = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const [ux, uy] = [(b.x - a.x) / h, (b.y - a.y) / h];
    // Engorda al bajar, y a ratos: una bajada larga respira en vez de ser un tubo
    const respira = 0.5 - 0.5 * Math.cos((i * PASO * 2 * Math.PI) / ritmo);
    const punta = Math.min(1, i / 12, (n - i) / 12);
    return { ux, uy, g: fino + grueso * Math.max(0, uy) ** 2.2 * respira * punta };
  });
  const puntos = base.map((p, i) => {
    let g = 0, c = 0;
    for (let j = Math.max(0, i - 5); j <= Math.min(n, i + 5); j++) { g += lados[j].g; c++; }
    return { x: p.x, y: p.y, dx: (-lados[i].uy * g) / c / 2, dy: (lados[i].ux * g) / c / 2 };
  });
  return { puntos, n };
}

const contorno = (puntos, a, b) => {
  let ida = '', vuelta = '';
  for (let i = a; i <= b; i++) {
    const { x, y, dx, dy } = puntos[i];
    ida += `${i === a ? 'M' : 'L'}${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
    vuelta = `L${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}${vuelta}`;
  }
  return `${ida}${vuelta}Z`;
};

/** Cuentas ensartadas o una estrella de aguja, giradas según el trazo. */
function ponerMarca(padre, { tipo, tamano: t, x, y, angulo }) {
  const g = crear('g', padre, { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tipo === 'cuentas' ? angulo.toFixed(1) : 0})` });
  const dentro = crear('g', g, { class: `hilo-${tipo}` });
  if (tipo === 'cuentas') {
    for (const [lugar, r] of [[-2.1, 0.5], [0, 1], [2.1, 0.5]]) crear('circle', dentro, { cx: lugar * t, r: r * t });
  } else {
    const c = t * 0.17, q = (a, b, x1, y1) => `Q${a} ${b} ${x1} ${y1}`;
    crear('path', dentro, {
      d: `M0 ${-t * 2.6}${q(c * 0.6, -c * 3, c, -c)}${q(c * 2, 0, t, 0)}${q(c * 2, 0, c, c)}${q(c * 0.6, c * 3, 0, t * 2.6)}`
        + `${q(-c * 0.6, c * 3, -c, c)}${q(-c * 2, 0, -t, 0)}${q(-c * 2, 0, -c, -c)}${q(-c * 0.6, -c * 3, 0, -t * 2.6)}Z`,
    });
  }
  return dentro;
}

/**
 * Prepara un trazo dentro de un <svg>. `hasta(largo)` lo muestra hasta ese punto:
 * solo se rehace el trozo donde está la pluma, así el resto no cuesta nada.
 */
export function crearTrazo(svg, ruta, estilo) {
  const { puntos, n } = medirCinta(ruta.d, estilo);
  const grupo = crear('g', svg, { class: `hilo-${estilo.tono ?? 'rojo'}` });
  const trozos = Array.from({ length: Math.ceil(n / TROZO) }, () => crear('path', grupo));
  // Hasta qué altura ha bajado la pluma en cada punto: dice cuánto dibujar según el scroll
  const alturas = [];
  puntos.forEach(({ y }, i) => alturas.push(Math.max(y, alturas[i - 1] ?? -Infinity)));
  const marcas = ruta.marcas.map((m) => {
    let en = 0, cerca = Infinity;
    puntos.forEach((p, i) => {
      const d = Math.hypot(p.x - m.x, p.y - m.y);
      if (d < cerca) [cerca, en] = [d, i];
    });
    return { en, elemento: ponerMarca(grupo, m) };
  });
  let hechos = 0;

  return {
    largo: n * PASO,
    puntos,
    paraAltura(y) {
      let a = 0, b = n;
      while (a < b) {
        const m = (a + b + 1) >> 1;
        if (alturas[m] <= y) a = m;
        else b = m - 1;
      }
      return (alturas[0] > y ? 0 : a) * PASO;
    },
    hasta(largo) {
      const fin = Math.min(n, Math.max(0, Math.round(largo / PASO)));
      if (fin === hechos) return;
      const [a, b] = [Math.floor(Math.min(fin, hechos) / TROZO), Math.floor(Math.max(fin, hechos) / TROZO)];
      for (let k = a; k <= Math.min(b, trozos.length - 1); k++) {
        const desde = k * TROZO, tope = Math.min(n, desde + TROZO + 1, fin);
        trozos[k].setAttribute('d', tope > desde ? contorno(puntos, desde, tope) : '');
      }
      for (const { en, elemento } of marcas) elemento.toggleAttribute('data-visto', fin > 0 && fin >= en);
      hechos = fin;
    },
  };
}
