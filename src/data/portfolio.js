// Todos tus datos están en este archivo.
// Si un enlace o el correo está vacío (""), la página no lo muestra.
export const personalInfo = {
  name: "Savier",
  lastName: "Soto",
  role: "Estudiante de Ingeniería en TI",
  tagline: "Estudio Ingeniería en TI en Loja, Ecuador. Programo sistemas y aquí puedes probarlos y ver cómo están hechos.",
  email: "savidev@gmail.com",
  github: "https://github.com/saviierr",
  linkedin: "",
  location: "Loja, Ecuador",
};

export const about = [
  "Soy Savier Soto, estudiante de Ingeniería en Tecnologías de la Información en la Universidad Internacional del Ecuador (UIDE), campus Loja.",
  "Me interesan el desarrollo Full Stack, la nube, la ciberseguridad y la experiencia de usuario. Me gusta entender lo que construyo y poder explicar por qué está hecho así.",
];

export const skills = [
  { group: "Backend", items: ["Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "SQLAlchemy"] },
  { group: "Nube y DevOps", items: ["AWS", "Azure", "Docker", "GitLab CI/CD"] },
  { group: "Interfaces", items: ["Figma", "React", "UX/UI"] },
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
    { titulo: "Mi parte", texto: "Partí de virtualpiano, un proyecto abierto de mherreradsci. Lo adapté de Linux a Windows, configuré el sonido, agregué una prueba de cámaras y escribí la guía de instalación." },
    { titulo: "Resultado", texto: "Toca tres octavas con sonido de piano y muestra en pantalla la posición del dedo en tres dimensiones." },
  ],
  plano: [
    { pieza: "Dos cámaras", funcion: "graban tus manos a la vez." },
    { pieza: "MediaPipe", funcion: "ubica las yemas en cada imagen." },
    { pieza: "Visión estéreo", funcion: "compara ambas y calcula la distancia." },
    { pieza: "Teclado virtual", funcion: "decide qué tecla cruzó el dedo." },
    { pieza: "FluidSynth", funcion: "hace sonar la nota." },
  ],
  enlaces: [
    { texto: "Ver proyecto original", url: "https://github.com/mherreradsci/virtualpiano" },
  ],
};

// Tarjetas anteriores: se quitan al terminar la Etapa 3.
export const projects = [
  {
    title: "API de estudiantes",
    tag: "Backend",
    desc: "API para crear, listar, consultar, actualizar y eliminar estudiantes, levantada con Docker Compose.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    link: "",
  },
  {
    title: "Sitio estático en Azure",
    tag: "Nube",
    desc: "Práctica de publicación en Azure Storage con despliegue automático desde GitLab y permisos por rol.",
    tech: ["Azure Storage", "GitLab CI/CD"],
    link: "",
  },
  {
    title: "API de identidad en AWS",
    tag: "Nube",
    desc: "API que comprueba la conexión con AWS y muestra con qué identidad se está accediendo.",
    tech: ["Node.js", "Express", "AWS SDK", "STS"],
    link: "",
  },
  {
    title: "Jipiro Seguro",
    tag: "UX/UI",
    desc: "Red comunitaria de seguridad y reportes para un barrio de Loja. Proyecto en equipo: mi parte son las interfaces móviles.",
    tech: ["Figma", "UI Kit", "Wireframes"],
    link: "",
  },
];
