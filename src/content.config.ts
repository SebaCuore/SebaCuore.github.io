import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un .md por trabajo y por idioma: trabajos/es/<id>.md y trabajos/en/<id>.md.
// Los archivos que empiezan con "_" se ignoran.
const trabajos = defineCollection({
  loader: glob({ base: './src/content/trabajos', pattern: '{es,en}/[^_]*.md' }),
  schema: ({ image }) =>
    z
      .object({
        titulo: z.string().min(1),
        tipo: z.enum(['investigacion', 'proyecto']),
        periodo: z.string().min(1),
        estado: z.enum(['En curso', 'Finalizado', 'En exploración', 'En pausa']),
        contexto: z.string().min(1),
        resumen: z.string().min(1).max(300),
        tecnologias: z.array(z.string()).default([]),
        destacado: z.boolean().default(false),
        orden: z.number().default(99),
        borrador: z.boolean().default(false),
        portada: image().optional(),
        portadaAlt: z.string().optional(),
        links: z.array(z.object({ texto: z.string(), url: z.string() })).default([]),
      })
      .refine((t) => !t.portada || t.portadaAlt, {
        message: 'Si hay portada, completá portadaAlt',
        path: ['portadaAlt'],
      }),
});

export const collections = { trabajos };
