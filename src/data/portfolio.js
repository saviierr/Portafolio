// Todos tus datos están en este archivo.
// Si un enlace o el correo está vacío (""), la página no lo muestra.
export const personalInfo = {
  name: "Savier",
  lastName: "Torres Soto",
  titular: "Aplicaciones web que aprenden de los datos.",
  presentacion: "Soy Savier Torres Soto. Desarrollo con Python y React, estudio Ingeniería en TI y busco prácticas o empleo.",
  email: "savidev@gmail.com",
  github: "https://github.com/saviierr",
  cv: "/CV-SavierTorresSoto.pdf",
};

export const sobreMi = [
  "Soy Savier Torres Soto y curso séptimo ciclo de Ingeniería en Tecnologías de la Información en la UIDE, campus Loja.",
  "En octubre y noviembre de 2025 hice mis prácticas preprofesionales en TECNYCOMPSA, en Yantzaza. Atendí tickets de soporte, di mantenimiento a equipos y apoyé la instalación de redes de fibra óptica.",
  "Me enfoco en el desarrollo Full Stack con Python e inteligencia artificial aplicada. Estoy aprendiendo computación en la nube y me interesa la ciberseguridad.",
  "Me gusta aprender construyendo, también con ayuda de IA, y entender lo que hago para poder explicarlo.",
];

export const prediventa = {
  id: "prediventa",
  nombre: "PrediVenta",
  icono: "caja",
  estado: "Proyecto académico, terminado y en línea",
  resumen: "Estima cuánto venderá cada familia de productos en cada tienda y explica por qué.",
  cifras: [
    { valor: "45 %", texto: "menos error que usar el promedio histórico" },
    { valor: "3 millones", texto: "de registros limpiados y organizados" },
    { valor: "57", texto: "pruebas, que cubren el 98 % del código del servidor" },
  ],
  ficha: [
    { titulo: "Problema", texto: "Una tienda que no sabe cuánto va a vender termina con producto de más o con perchas vacías." },
    { titulo: "Solución", texto: "Una aplicación que estima cuánto venderá cada familia de productos en cada tienda y explica qué factores influyen." },
    { titulo: "Mi parte", texto: "Desarrollé todo el sistema con ayuda de IA: datos, modelo, API, interfaz y despliegue. Anderson Calva ayudó en la exposición." },
    { titulo: "Decisión", texto: "Random Forest fue más preciso (error medio de 74 unidades), pero elegí LightGBM: entrenó casi nueve veces más rápido y el archivo pesa 1,2 MB, apto para un servidor gratuito." },
    { titulo: "Resultado", texto: "En un mes de ventas que el modelo no había visto, el error medio fue de 88 unidades. Usar el promedio histórico daba 160, así que el error bajó un 45 %." },
  ],
  plano: [
    { pieza: "React", funcion: "pide tienda, familia, fecha y promoción." },
    { pieza: "FastAPI", funcion: "agrega feriados y precio del petróleo." },
    { pieza: "LightGBM", funcion: "calcula la venta estimada." },
    { pieza: "Docker en Render", funcion: "lo mantiene en línea." },
  ],
  stack: [
    { nombre: "PySpark", uso: "limpia y organiza más de 3 millones de registros." },
    { nombre: "LightGBM", uso: "estima la venta. Se entrenó con 1,1 millones de registros." },
    { nombre: "FastAPI", uso: "valida los datos, agrega feriados y precio del petróleo, y responde." },
    { nombre: "React", uso: "muestra el formulario, los gráficos y la explicación." },
    { nombre: "pytest", uso: "57 pruebas que cubren el 98 % del código del servidor." },
    { nombre: "Docker", uso: "empaqueta la API y la interfaz para publicarlas en Render." },
  ],
  enlaces: [
    { texto: "Abrir PrediVenta", url: "https://proyecto-de-prediccion-de-ventas-07ek.onrender.com" },
    { texto: "Ver código", url: "https://github.com/saviierr/Proyecto-de-prediccion-de-ventas-minoristas" },
    { texto: "Ver la API", url: "https://proyecto-de-prediccion-de-ventas.onrender.com/docs" },
  ],
  aviso: "La primera carga puede tardar cerca de un minuto. Si aparece un error, recarga la página.",
};

export const piano = {
  id: "piano",
  nombre: "Piano virtual con IA",
  icono: "piano",
  estado: "Proyecto académico, adaptado de código abierto",
  resumen: "Un piano que se toca en el aire: las cámaras siguen tus dedos y un tutor te guía nota por nota.",
  cifras: [
    { valor: "37", texto: "teclas en el teclado virtual" },
    { valor: "64 de 64", texto: "notas acertadas con una cámara, en una prueba con fotos y empuje simulado" },
    { valor: "21", texto: "puntos seguidos en cada mano" },
  ],
  ficha: [
    { titulo: "Problema", texto: "Para practicar piano hace falta tener uno cerca." },
    { titulo: "Solución", texto: "Un piano de 37 teclas que se toca en el aire. Dos cámaras calculan a qué distancia está cada dedo y suena la tecla que cruzas." },
    { titulo: "Mi parte", texto: "Partí de virtualpiano, un proyecto abierto de mherreradsci que ya detectaba las manos. Lo adapté de Linux a Windows y, con ayuda de IA, le agregué un tutor que te guía nota por nota, volumen según la rapidez del dedo, calibración y un modo de una sola cámara." },
    { titulo: "Decisión", texto: "Con una cámara no hay visión estéreo, así que la distancia se estima por el tamaño de la palma. Fue la medida más estable de las que se compararon con fotos." },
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
  stack: [
    { nombre: "Python", uso: "une la detección, el teclado, el tutor y el sonido." },
    { nombre: "OpenCV", uso: "lee las cámaras y dibuja la pantalla." },
    { nombre: "MediaPipe", uso: "ubica 21 puntos de cada mano." },
    { nombre: "mido", uso: "lee canciones propias en formato MIDI." },
    { nombre: "FluidSynth", uso: "hace sonar cada nota con el volumen del golpe." },
    { nombre: "unittest", uso: "37 pruebas que corren sin cámaras ni parlantes." },
  ],
  enlaces: [
    { texto: "Ver proyecto original", url: "https://github.com/mherreradsci/virtualpiano" },
  ],
};

export const portafolio = {
  id: "portafolio",
  nombre: "Este portafolio",
  icono: "lapiz",
  estado: "Proyecto personal, en línea",
  resumen: "La página que estás viendo, dibujada en código y sin librerías de animación.",
  cifras: [
    { valor: "1", texto: "dependencia: React" },
    { valor: "7,17", texto: "de contraste mínimo en el texto; antes era 2,97" },
    { valor: "100 %", texto: "utilizable solo con el teclado" },
  ],
  ficha: [
    { titulo: "Problema", texto: "La versión anterior mostraba un ojo gigante y no decía qué sé programar." },
    { titulo: "Solución", texto: "Tres proyectos con algo que ver o probar, y un botón que enseña cómo está hecho cada uno." },
    { titulo: "Mi parte", texto: "Definí el contenido, elegí la dirección y revisé cada etapa. Escribí el código con ayuda de IA." },
    { titulo: "Decisión", texto: "Quitar Tailwind y las librerías de animación. La página se ve igual y solo depende de React." },
    { titulo: "Resultado", texto: "El contraste mínimo del texto subió de 2,97 a 7,17 y la imagen más pesada bajó de 672 a 123 KB. Toda la página se puede usar solo con el teclado." },
  ],
  plano: [
    { pieza: "React", funcion: "arma la página por componentes." },
    { pieza: "CSS con variables", funcion: "cambia entre el modo día y el modo noche." },
    { pieza: "Canvas", funcion: "dibuja la firma y la caligrafía." },
    { pieza: "Web Audio", funcion: "genera las notas del piano." },
  ],
  stack: [
    { nombre: "React", uso: "arma la página por componentes, con los textos en un solo archivo." },
    { nombre: "CSS con variables", uso: "cambia entre el modo día y el modo noche." },
    { nombre: "Canvas", uso: "dibuja la firma y el nombre en caligrafía." },
    { nombre: "Web Audio", uso: "genera las notas del piano sin archivos de sonido." },
  ],
  enlaces: [
    { texto: "Ver código", url: "https://github.com/saviierr/Portafolio" },
  ],
};

// Solo tecnologías con evidencia. Al agregar una, di dónde se usó.
export const habilidades = [
  {
    grupo: "Usadas en proyectos",
    lista: [
      { nombre: "Python, FastAPI y pytest", uso: "La API y las pruebas de PrediVenta." },
      { nombre: "React", uso: "La interfaz de PrediVenta y este portafolio." },
      { nombre: "PySpark, scikit-learn y LightGBM", uso: "Los datos y el modelo de PrediVenta." },
      { nombre: "OpenCV y MediaPipe", uso: "La detección de manos del piano virtual." },
      { nombre: "TypeScript, NestJS, Prisma y PostgreSQL", uso: "Un sistema de trazabilidad de cacao con blockchain, ya terminado." },
      { nombre: "Docker", uso: "PrediVenta, publicada en Render." },
    ],
  },
  {
    grupo: "Practicadas en clase",
    lista: [
      { nombre: "AWS: EC2, S3 y Bedrock", uso: "Publiqué una API en un servidor. Con otra guardé archivos y generé texto." },
      { nombre: "Azure: Blob Storage y OpenAI", uso: "Adapté la API de archivos y texto, con enlaces que vencen." },
      { nombre: "Node.js y Express", uso: "La API que conecté con AWS y Azure." },
      { nombre: "Flutter", uso: "Aplicaciones móviles con mapas, cámara y base de datos local." },
      { nombre: "SQLAlchemy", uso: "Una API de estudiantes con base de datos PostgreSQL." },
    ],
  },
  {
    grupo: "Aprendiendo ahora",
    lista: [
      { nombre: "AWS sin servidores y GitLab CI", uso: "NEURA MIX, proyecto de un equipo de tres. Está en diseño." },
    ],
  },
  {
    grupo: "Me interesa",
    lista: [
      { nombre: "Ciberseguridad", uso: "Hice un módulo que busca señales de rostros manipulados. No he medido su precisión." },
    ],
  },
];
