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
