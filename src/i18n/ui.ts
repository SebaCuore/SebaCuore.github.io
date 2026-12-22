import type { Idioma } from '../lib/trabajos';

/** Textos fijos de la interfaz, en los dos idiomas. */
export const ui = {
  es: {
    saltar: 'Saltar al contenido',
    inicio: 'Inicio',
    nav: { sobre: 'Sobre mí', trabajos: 'Trabajos', formacion: 'Formación', contacto: 'Contacto' },
    navEtiqueta: 'Secciones',
    tema: { grupo: 'Tema', claro: 'Claro', oscuro: 'Oscuro', sistema: 'Sistema' },
    otroIdioma: { texto: 'English', lang: 'en' as Idioma },
    tipos: { investigacion: 'Investigación', proyecto: 'Proyecto' },
    estados: {
      'En curso': 'En curso',
      Finalizado: 'Finalizado',
      'En exploración': 'En exploración',
      'En pausa': 'En pausa',
    },
    filtro: {
      grupo: 'Filtrar trabajos',
      todos: 'Todos',
      investigacion: 'Investigación',
      proyecto: 'Proyectos',
      uno: 'Se muestra 1 trabajo',
      varios: 'Se muestran {n} trabajos',
    },
    sobreTitulo: 'Sobre mí',
    intereses: 'Me interesa',
    trabajosTitulo: 'Trabajos',
    tecnologias: 'Tecnologías',
    formacionTitulo: 'Formación',
    cursosTitulo: 'Cursos',
    contactoTitulo: 'Contacto',
    contactoTexto: 'Si querés hablar de un proyecto, de investigación o de una oportunidad, escribime.',
    ficha: { contexto: 'Contexto', periodo: 'Período', estado: 'Estado', tecnologias: 'Tecnologías', links: 'Links' },
    fichaEtiqueta: 'Ficha del trabajo',
    volver: 'Volver a trabajos',
    noEncontrada: {
      titulo: 'Esta página no existe',
      texto: 'Puede que el link esté mal escrito o que el trabajo se haya movido.',
      boton: 'Ir al inicio',
    },
    pie: 'Sitio hecho con Astro.',
    codigoSitio: 'Código del sitio',
  },
  en: {
    saltar: 'Skip to content',
    inicio: 'Home',
    nav: { sobre: 'About', trabajos: 'Work', formacion: 'Education', contacto: 'Contact' },
    navEtiqueta: 'Sections',
    tema: { grupo: 'Theme', claro: 'Light', oscuro: 'Dark', sistema: 'System' },
    otroIdioma: { texto: 'Español', lang: 'es' as Idioma },
    tipos: { investigacion: 'Research', proyecto: 'Project' },
    estados: {
      'En curso': 'In progress',
      Finalizado: 'Completed',
      'En exploración': 'Exploring',
      'En pausa': 'On hold',
    },
    filtro: {
      grupo: 'Filter work',
      todos: 'All',
      investigacion: 'Research',
      proyecto: 'Projects',
      uno: 'Showing 1 item',
      varios: 'Showing {n} items',
    },
    sobreTitulo: 'About me',
    intereses: "I'm interested in",
    trabajosTitulo: 'Work',
    tecnologias: 'Technologies',
    formacionTitulo: 'Education',
    cursosTitulo: 'Courses',
    contactoTitulo: 'Contact',
    contactoTexto: "If you'd like to talk about a project, research or an opportunity, get in touch.",
    ficha: { contexto: 'Context', periodo: 'Period', estado: 'Status', tecnologias: 'Technologies', links: 'Links' },
    fichaEtiqueta: 'Project details',
    volver: 'Back to work',
    noEncontrada: {
      titulo: "This page doesn't exist",
      texto: 'The link may be mistyped or the work may have moved.',
      boton: 'Go to the home page',
    },
    pie: 'Site built with Astro.',
    codigoSitio: 'Site source code',
  },
} as const;

/** Ruta en el idioma pedido: español sin prefijo, inglés con /en. */
export function ruta(idioma: Idioma, camino: string) {
  return idioma === 'es' ? camino : `/en${camino}`;
}
