# Portfolio de Sebastián Castillo

Sitio personal con investigaciones y proyectos, en español e inglés. Hecho con [Astro](https://astro.build), salida estática y publicado en GitHub Pages: https://sebacuore.github.io

## Levantar el proyecto

Necesitás Node 22.23.4 o superior, en una versión par.

```bash
npm install
npm run dev       # http://localhost:4321, se actualiza solo al guardar
npm run build     # revisa tipos y contenido, y genera dist/
npm run preview   # sirve dist/ como quedaría publicado
```

## Agregar un trabajo

Cada trabajo son dos archivos Markdown, uno por idioma, con el mismo nombre. El nombre del archivo, en minúsculas y con guiones, es la URL: `mi-trabajo.md` se publica en `/trabajo/mi-trabajo/` y en `/en/trabajo/mi-trabajo/`.

### Desde la compu

1. Copiá `src/content/trabajos/_plantilla.md` a `src/content/trabajos/es/mi-trabajo.md` y a `src/content/trabajos/en/mi-trabajo.md`.
2. Completá el encabezado (entre los `---`) y escribí el cuerpo.
3. Corré `npm run build`. Si falta un dato obligatorio, el build falla y dice en qué archivo y qué campo.
4. Mirá el resultado con `npm run dev`. Después hacé commit y push.

### Desde la web de GitHub

1. Entrá a `src/content/trabajos/es/` y usá **Add file → Create new file**.
2. Llamalo `mi-trabajo.md` y pegá el contenido de `_plantilla.md`.
3. Completalo y guardá con **Commit changes**. Repetí en `src/content/trabajos/en/`.
4. El sitio se publica solo. Si algo está mal, el build falla en la pestaña **Actions** y el sitio anterior sigue en línea.

### Campos del encabezado

| Campo | Obligatorio | Valores |
|---|---|---|
| `titulo` | sí | Texto |
| `tipo` | sí | `investigacion` o `proyecto` |
| `periodo` | sí | Texto libre: `"2026"`, `"2025 - 2026"` |
| `estado` | sí | `En curso`, `Finalizado`, `En exploración` o `En pausa` (en español también en el archivo en inglés) |
| `contexto` | sí | Materia, grupo, empresa o personal |
| `resumen` | sí | Hasta 300 caracteres. Es lo que se ve en la tarjeta |
| `tecnologias` | no | Lista: `[Python, Kafka]` |
| `destacado` | no | `true` ocupa más lugar en la portada |
| `orden` | no | El menor aparece primero |
| `borrador` | no | `true` se ve en `npm run dev` pero no se publica |
| `portada` y `portadaAlt` | no | Imagen y su descripción. Si hay portada, la descripción es obligatoria |
| `links` | no | Lista de `{ texto, url }`. Los que tienen `url` vacía no se muestran |

## Imágenes y PDFs

- **Imágenes de los trabajos:** en `src/content/trabajos/imagenes/`. Se enlazan con `../imagenes/archivo.png`, tanto en `portada` como en el cuerpo: `![descripción](../imagenes/archivo.png)`. Astro las optimiza solo. Para la portada conviene PNG o JPG: es la imagen que se ve al compartir el link, y las redes no muestran SVG.
- **PDFs y otros archivos para descargar:** en `public/trabajos/`. Se enlazan como `/trabajos/archivo.pdf`.

## Datos personales

Bio, frase del inicio, intereses, contacto, formación y cursos están en `src/data/perfil.ts`, en los dos idiomas. Un link con `url` vacía no se muestra.

Los textos fijos de la interfaz, como los menús y los botones, están en `src/i18n/ui.ts`.

## Publicar

Cada push a `main` publica el sitio con GitHub Actions. Si algo falla, el detalle está en la pestaña **Actions** del repo, y mientras tanto sigue en línea la versión anterior.

## Diseño

Colores, tipografía, formas y reglas de movimiento: [`docs/diseno.md`](docs/diseno.md).
