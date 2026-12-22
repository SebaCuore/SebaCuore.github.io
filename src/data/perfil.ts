// Datos personales del sitio. Para cambiar bio, links, formación o cursos, se edita solo este archivo.
// Los textos van en los dos idiomas: { es: '...', en: '...' }. Un link con url vacía no se muestra.

type Texto = { es: string; en: string };

export const perfil = {
  nombre: 'Sebastián Castillo',
  rol: {
    es: 'Estudiante de Ingeniería en Sistemas de Información',
    en: 'Information Systems Engineering student',
  } satisfies Texto,
  ubicacion: {
    es: 'Concepción del Uruguay, Entre Ríos, Argentina',
    en: 'Concepción del Uruguay, Entre Ríos, Argentina',
  } satisfies Texto,
  // Frase del hero. Propuesta por Claude a partir de la bio: Seba la revisa.
  frase: {
    es: 'Investigo agentes inteligentes y construyo sistemas del lado del backend.',
    en: 'I research intelligent agents and build systems on the backend side.',
  } satisfies Texto,
  foto: '', // más adelante: ruta a una imagen en src/assets
  bio: [
    {
      es: 'Curso cuarto año de Ingeniería en Sistemas de Información y este año termino el título intermedio de Analista de Sistemas. Programo sobre todo en Python y C#.',
      en: "I'm in my fourth year of Information Systems Engineering, and this year I'm finishing the intermediate degree of Systems Analyst. I mostly program in Python and C#.",
    },
    {
      es: 'Participo en GIICOS, un grupo de investigación en inteligencia computacional y optimización de sistemas, donde desarrollo el proyecto PRAISE. En paralelo armo proyectos propios y de la cursada, casi todos del lado del backend.',
      en: "I'm part of GIICOS, a research group on computational intelligence and systems optimization, where I develop the PRAISE project. Alongside that I build my own and coursework projects, almost all of them on the backend side.",
    },
  ] satisfies Texto[],
  intereses: [
    { es: 'Inteligencia computacional', en: 'Computational intelligence' },
    { es: 'Optimización de sistemas', en: 'Systems optimization' },
    { es: 'Backend y arquitectura de soluciones', en: 'Backend and solution architecture' },
    { es: 'Agentes y LLMs', en: 'Agents and LLMs' },
  ] satisfies Texto[],
  contacto: {
    email: '', // Seba decidió no publicar el email (spam)
    links: [
      { texto: 'GitHub', url: 'https://github.com/SebaCuore' },
      { texto: 'LinkedIn', url: 'https://www.linkedin.com/in/sebastiancastillojuriol' },
    ],
  },
  formacion: [
    {
      periodo: { es: 'En curso', en: 'In progress' },
      titulo: { es: 'Ingeniería en Sistemas de Información', en: 'Information Systems Engineering' },
      lugar: 'UTN, Facultad Regional Concepción del Uruguay',
      nota: { es: 'Cuarto año.', en: 'Fourth year.' },
    },
    {
      periodo: { es: '2026', en: '2026' },
      titulo: { es: 'Analista de Sistemas (título intermedio)', en: 'Systems Analyst (intermediate degree)' },
      lugar: 'UTN, Facultad Regional Concepción del Uruguay',
      nota: { es: 'Cursando el Seminario Integrador.', en: 'Taking the Capstone Seminar.' },
    },
    {
      periodo: { es: '', en: '' },
      titulo: { es: 'Técnico en Administración de Empresas', en: 'Business Administration Technician' },
      lugar: '',
      nota: { es: '', en: '' },
    },
  ],
  cursos: [
    { titulo: { es: 'Python (dos cursos)', en: 'Python (two courses)' }, lugar: 'Cisco Networking Academy', nota: { es: '', en: '' } },
    { titulo: { es: 'Análisis de datos', en: 'Data analysis' }, lugar: 'Cisco Networking Academy', nota: { es: 'En curso', en: 'In progress' } },
    { titulo: { es: 'Fundamentos de backend', en: 'Backend fundamentals' }, lugar: 'Microsoft, Coursera', nota: { es: 'En curso', en: 'In progress' } },
    { titulo: { es: 'Fundamentos e Intuición del Cómputo Cuántico', en: 'Quantum Computing Fundamentals and Intuition' }, lugar: 'CACCIC 2026', nota: { es: '', en: '' } },
  ],
};
