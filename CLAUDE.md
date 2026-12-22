# CLAUDE.md

Portfolio personal de Sebastián Castillo (Seba), estudiante de Ingeniería en Sistemas de Información. Muestra investigaciones y proyectos a empresas y a gente del ámbito académico. Astro 7, salida estática, español e inglés, publicado en GitHub Pages desde `main`.

## Comandos

```bash
npm run dev       # servidor local en http://localhost:4321
npm run build     # astro check + astro build: tiene que terminar con 0 errores y 0 warnings
npm run preview   # sirve dist/
```

## Estructura

```
src/content.config.ts          esquema de los trabajos (validado al compilar)
src/content/trabajos/es/*.md   un archivo por trabajo en español
src/content/trabajos/en/*.md   el mismo archivo en inglés, mismo nombre
src/content/trabajos/imagenes/ portadas y figuras
src/content/trabajos/_plantilla.md
src/data/perfil.ts             bio, contacto, formación y cursos (es/en)
src/i18n/ui.ts                 textos fijos de la interfaz y ruta(idioma, camino)
src/lib/trabajos.ts            obtenerTrabajos(idioma): ordena y saca borradores
src/layouts/Base.astro         <head>, SEO, Open Graph, tema, Header y Footer
src/components/                Portada, Hero, DiagramaFondo, Trabajos, TarjetaTrabajo, DetalleTrabajo...
src/pages/                     index, en/index, trabajo/[id], en/trabajo/[id], 404
src/styles/global.css          Tailwind 4 + tokens de color (claro/oscuro) + estilos de componentes
public/                        og.png, favicon, PDFs en public/trabajos/
docs/diseno.md                 dirección visual elegida: manda sobre cualquier decisión visual
_local/                        material privado de Seba, en .gitignore: nunca se sube
```

Español va en `/` e inglés en `/en/`. Portada, detalle y navegación usan siempre `obtenerTrabajos()`, nunca `getCollection` directo, para que no se publique un borrador.

## Agregar o actualizar un trabajo

Seba deja el material en bruto en `_local/para-subir/<id>/`, con un `explicacion.md` (plantilla en `_local/para-subir/_plantilla-explicacion.md`). Cuando pida procesarlo:

1. Leé la explicación y el material completo. Del código sacá solo lo necesario.
2. Preguntale a Seba lo que falte o no esté claro.
3. Copiá `_plantilla.md` a `es/<id>.md` y a `en/<id>.md`, y completalos.
4. Si suma, armá imágenes o diagramas con la paleta de `docs/diseno.md`, siempre con texto alternativo. La portada va en PNG o JPG, porque es la imagen al compartir.
5. Corré `npm run build` y mostrale el resultado en `npm run dev`.
6. Recién con su OK hacé el commit y mové la carpeta a `_local/publicado/`.

Los datos personales se cambian en `src/data/perfil.ts`. Para agregar contenido no hace falta tocar componentes.

## Reglas

- **No inventar** proyectos, métricas, tecnologías, resultados ni experiencia. Si falta un dato, preguntale a Seba o dejalo vacío, y anotalo en `_local/falta-completar.md`. Nada de lorem ipsum. Si redactás un texto que no salió de él, como una frase o una traducción, avisale para que lo revise.
- **Privacidad:** el repo es público. Nada de `_local/`, nada de trabajo de otros miembros de GIICOS sin permiso, ni datos personales que Seba no haya autorizado (hoy: GitHub y LinkedIn; el email **no** se publica, por decisión de Seba).
- **Diseño:** respetá `docs/diseno.md`. Colores vivos solo como relleno, con texto en berenjena encima. Nada de degradés, sombras difusas ni etiquetas en mayúsculas.
- **Accesibilidad:** contraste AA en los dos temas, foco visible, navegación por teclado, `alt` en imágenes y `prefers-reduced-motion` respetado.
- **Git:** un commit por cambio, con mensaje en español. **No hagas push sin que Seba lo pida.**
- Explicale las decisiones de arquitectura en dos o tres líneas: quiere entenderlas y decidir él.
