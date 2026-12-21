import { getCollection, type CollectionEntry } from 'astro:content';

export type Idioma = 'es' | 'en';

export type Trabajo = CollectionEntry<'trabajos'> & {
  /** Nombre del archivo sin el idioma: define la URL (/trabajo/<slug>/). */
  slug: string;
  idioma: Idioma;
};

/**
 * Trabajos de un idioma, ordenados por `orden` y sin borradores al publicar.
 * Portada, detalle y navegación usan siempre esta función, nunca getCollection.
 */
export async function obtenerTrabajos(idioma: Idioma): Promise<Trabajo[]> {
  const prefijo = `${idioma}/`;
  const trabajos = await getCollection(
    'trabajos',
    ({ id, data }) => id.startsWith(prefijo) && (import.meta.env.DEV || !data.borrador),
  );
  return trabajos
    .map((t) => ({ ...t, slug: t.id.slice(prefijo.length), idioma }))
    .sort((a, b) => a.data.orden - b.data.orden);
}

/** Links que se muestran: los que tienen url. */
export function linksVisibles(trabajo: Trabajo) {
  return trabajo.data.links.filter((l) => l.url.trim() !== '');
}
