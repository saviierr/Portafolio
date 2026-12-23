// Todos tus datos están en este archivo.
// Si un enlace o el correo está vacío (""), la página no lo muestra.
export const personalInfo = {
  name: "Savier",
  lastName: "Torres Soto",
  tagline: "Desarrollo aplicaciones web con Python y React, y les integro modelos de machine learning.",
  situacion: "Estudio Ingeniería en TI en Loja, Ecuador. Busco prácticas o empleo.",
  email: "savidev@gmail.com",
  github: "https://github.com/saviierr",
};

export const sobreMi = [
  "Soy Savier Torres Soto y curso séptimo ciclo de Ingeniería en Tecnologías de la Información en la UIDE, campus Loja.",
  "En octubre y noviembre de 2025 hice mis prácticas preprofesionales en TECNYCOMPSA, en Yantzaza. Atendí tickets de soporte, di mantenimiento a equipos y apoyé la instalación de redes de fibra óptica.",
  "Me enfoco en el desarrollo Full Stack con Python e inteligencia artificial aplicada. Estoy aprendiendo computación en la nube y me interesa la ciberseguridad.",
  "Me gusta aprender construyendo, también con ayuda de IA, y entender lo que hago para poder explicarlo.",
];

export const prediventa = {
  nombre: "PrediVenta",
  estado: "Proyecto académico, terminado y en línea",
  ficha: [
    { titulo: "Problema", texto: "Una tienda que no sabe cuánto va a vender termina con producto de más o con perchas vacías." },
    { titulo: "Solución", texto: "Una aplicación que estima la venta de cada familia de productos a partir de más de 3 millones de registros históricos." },
    { titulo: "Mi parte", texto: "Desarrollé todo el sistema: datos, modelo, API, interfaz y despliegue. Lo expuse junto con Anderson Calva." },
    { titulo: "Resultado", texto: "El modelo obtuvo un R² de 0,957 y un error medio de 88 unidades. Las 57 pruebas del servidor pasaron." },
  ],
  plano: [
    { pieza: "React", funcion: "pide tienda, familia, fecha y promoción." },
    { pieza: "FastAPI", funcion: "agrega feriados y precio del petróleo." },
    { pieza: "LightGBM", funcion: "calcula la venta estimada." },
    { pieza: "Docker en Render", funcion: "lo mantiene en línea." },
  ],
  enlaces: [
    { texto: "Abrir PrediVenta", url: "https://proyecto-de-prediccion-de-ventas-07ek.onrender.com" },
    { texto: "Ver código", url: "https://github.com/saviierr/Proyecto-de-prediccion-de-ventas-minoristas" },
  ],
  aviso: "La primera carga puede tardar cerca de un minuto. Si aparece un error, recarga la página.",
};

export const piano = {
  nombre: "Piano virtual con IA",
  estado: "Proyecto académico, adaptado de código abierto",
  ficha: [
    { titulo: "Problema", texto: "Para practicar piano hace falta tener uno cerca." },
    { titulo: "Solución", texto: "Un piano de 37 teclas que se toca en el aire. Dos cámaras calculan a qué distancia está cada dedo y suena la tecla que cruzas." },
    { titulo: "Mi parte", texto: "Partí de virtualpiano, un proyecto abierto de mherreradsci que ya detectaba las manos. Lo adapté de Linux a Windows y, con ayuda de IA, le agregué un tutor que te guía nota por nota, volumen según la rapidez del dedo, calibración y un modo de una sola cámara." },
    { titulo: "Resultado", texto: "El tutor marca aciertos y errores, y al final da tu porcentaje. Con una cámara acertó las 64 notas de una prueba con fotos de manos y el empuje simulado. Lo que agregué al modo de dos cámaras solo está probado en simulación." },
  ],
  plano: [
    { pieza: "Dos cámaras", funcion: "graban tus manos a la vez." },
    { pieza: "MediaPipe", funcion: "ubica las yemas en cada imagen." },
    { pieza: "Visión estéreo", funcion: "compara ambas y calcula la distancia." },
    { pieza: "Teclado virtual", funcion: "decide qué tecla cruzó el dedo." },
    { pieza: "Tutor", funcion: "compara la nota con la canción." },
    { pieza: "FluidSynth", funcion: "hace sonar la nota." },
  ],
  enlaces: [
    { texto: "Ver proyecto original", url: "https://github.com/mherreradsci/virtualpiano" },
  ],
};

export const portafolio = {
  nombre: "Este portafolio",
  estado: "Proyecto personal, en desarrollo",
  ficha: [
    { titulo: "Problema", texto: "La versión anterior mostraba un ojo gigante y no decía qué sé programar." },
    { titulo: "Solución", texto: "Tres proyectos con algo que ver o probar, y un botón que enseña cómo está hecho cada uno." },
    { titulo: "Mi parte", texto: "Definí el contenido, elegí la dirección y revisé cada etapa. El código se hizo con ayuda de IA." },
    { titulo: "Resultado", texto: "El contraste mínimo del texto subió de 2,97 a 7,17 y la imagen más pesada bajó de 672 a 123 KB. Toda la página se puede usar solo con el teclado." },
  ],
  plano: [
    { pieza: "React", funcion: "arma la página por componentes." },
    { pieza: "CSS con variables", funcion: "cambia entre día, noche y boceto." },
    { pieza: "Canvas", funcion: "dibuja la tinta del nombre." },
    { pieza: "Web Audio", funcion: "genera las notas del piano." },
  ],
  enlaces: [],
};
