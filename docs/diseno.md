# Diseño: dirección B, "Plano vivo"

Elegida por Seba el 2026-12-21. Este documento manda sobre cualquier decisión visual. Si algo no está acá, se decide en línea con esto y se agrega.

## Concepto

El sitio es un diagrama de arquitectura dibujado a mano alzada: nodos y conexiones como los de un sistema con Kafka o un agente en su entorno. Es técnico y preciso en la estructura, y casual y divertido en la forma. Nada de todo líneas rectas: curvas en las conexiones, bordes gruesos redondeados, bloques de color.

Tiene que transmitir que Seba hace las cosas bien, de forma eficiente y precisa. Lo divertido está en la forma, nunca en el desorden.

## Color

Los colores vivos son **rellenos**, nunca texto sobre el fondo. Todo texto sobre un relleno de color va en Berenjena, en los dos temas.

| Token | Nombre | Claro | Oscuro | Uso |
|---|---|---|---|---|
| `--fondo` | Tiza / Noche berenjena | `#FBFBFE` | `#1B1730` | Fondo de página |
| `--superficie` | Blanco / Berenjena media | `#FFFFFF` | `#251F40` | Cuerpo del detalle, paneles |
| `--texto` | Berenjena / Lila claro | `#1F1A33` | `#F1EEFA` | Texto principal, bordes gruesos, trazos del diagrama |
| `--texto-suave` | Berenjena gris / Lila gris | `#4A4460` | `#BDB6D6` | Texto secundario, metadatos |
| `--investigacion` | Girasol | `#FFC83D` | `#FFC83D` | Relleno de tarjetas y encabezados de investigación |
| `--proyecto` | Chicle | `#FF5C8A` | `#FF5C8A` | Relleno de tarjetas y encabezados de proyecto |
| `--turquesa` | Turquesa | `#00A3A1` | `#00A3A1` | Nodos del fondo, detalles decorativos |
| `--enlace` | Turquesa profunda / Turquesa clara | `#00706E` | `#2ED3CF` | Links y anillo de foco |
| `--sobre-color` | Berenjena | `#1F1A33` | `#1F1A33` | Texto y bordes sobre girasol, chicle y turquesa |

Contraste (AA): Berenjena sobre girasol, chicle y turquesa da más de 4.5:1. El enlace da más de 4.5:1 sobre su fondo en los dos temas. No usar girasol, chicle ni turquesa como color de texto.

En oscuro, los bordes gruesos de las tarjetas de color siguen en Berenjena: la tarjeta es un "sticker" pegado sobre el fondo oscuro.

## Tipografía

Una sola familia: **Recursive** (variable), alojada en el sitio con `font-display: swap`. Sus ejes son el sistema:

| Rol | Eje `CASL` | Eje `MONO` | Peso | Inclinación |
|---|---|---|---|---|
| Títulos y nombre | 1 (casual) | 0 | 800 | 0 |
| Texto | 0 (lineal) | 0 | 400 | 0 |
| Énfasis en texto | 0 | 0 | 600 | 0 |
| Metadatos (estado, período, contexto) | 0 | 0 | 600 | 0 |
| Código y etiquetas de tecnología | 0 | 1 | 400 | 0 |

Escala (base 18 px, razón 1.25): 14.4 · 18 · 22.5 · 28 · 35 · 44 · 55 px. El nombre en el hero usa `clamp()` hasta unos 72 px.

- Texto con interlineado 1.6. Títulos con 1.1.
- Columna de lectura de unos 65 caracteres.
- Todo en minúsculas de oración. Sin etiquetas en mayúsculas, sin una palabra resaltada dentro de un título.

## Formas

| Elemento | Forma |
|---|---|
| Tarjeta de trabajo | Radio 18 px, borde 2.5 px en `--texto` (o `--sobre-color` si tiene relleno), sin sombra |
| Etiqueta de tecnología | Píldora, borde 1.5 px, fondo `--superficie`, Recursive mono |
| Botones y links principales | Píldora, borde 2.5 px |
| Nodos del diagrama | Píldora, rectángulo redondeado (radio 10) o círculo, borde 2.5 px |
| Conexiones | Curvas bézier, trazo 3 px, puntas redondeadas |

Sin sombras difusas ni degradés. La profundidad la dan el borde grueso y el color plano.

## Movimiento

- **Tarjetas:** derechas en reposo. Al pasar el cursor, o al recibir foco con teclado, se inclinan de forma sutil: `rotate(±0.8deg)` y `translateY(-2px)`, 180 ms, `ease-out`. Las impares giran hacia un lado y las pares hacia el otro, para que se sienta hecho a mano.
- Con `prefers-reduced-motion: reduce` no hay inclinación ni desplazamiento: solo cambia el borde a `--enlace`.
- En la v1 no hay animaciones de entrada ni de scroll. Nada queda invisible esperando un scroll.

## Elemento distintivo: el diagrama de fondo

Un diagrama de nodos y conexiones detrás del hero, a la derecha en escritorio y debajo del texto en celular. Los nodos llevan nombres reales del trabajo de Seba (agente, entorno, kafka, api, base de datos), nunca inventados.

- **v1:** SVG estático, con `aria-hidden`. Liviano y sin JavaScript.
- **v2:** "mensajes" (puntos) que viajan por las conexiones y líneas que se dibujan al cargar. Se desactiva con `prefers-reduced-motion`.

Fuera del hero, el motivo vuelve como un trazo curvo que conecta secciones. Es un recurso discreto, no una decoración repetida.

## Layout

Alineado a la izquierda. Contenedor de unos 1120 px.

Portada en escritorio:

```
┌──────────────────────────────────────────────────────┐
│ nombre                     inicio  trabajos  … ◐  ES │  navegación fija
├──────────────────────────────────────────────────────┤
│ Sebastián Castillo          ( agente )──╮            │
│ frase de lo que hace                    ╰─[ kafka ]  │  hero + diagrama
│ [GitHub] [LinkedIn] [Email]     ○──────╯             │
├──────────────────────────────────────────────────────┤
│ Sobre mí: bio, áreas de interés                      │
├──────────────────────────────────────────────────────┤
│ Trabajos   (Todos) (Investigación) (Proyectos)       │
│ ┌────────────────────────┐ ┌──────────┐              │
│ │ destacado: 2 columnas  │ │ tarjeta  │              │
│ └────────────────────────┘ └──────────┘              │
├──────────────────────────────────────────────────────┤
│ Formación y cursos (línea de tiempo con nodos)       │
│ Contacto                                             │
└──────────────────────────────────────────────────────┘
```

En celular todo va en una columna, con el diagrama más chico debajo del texto del hero.

### Tarjeta de trabajo

- Relleno girasol (investigación) o chicle (proyecto). El tipo se distingue por color y además por texto: nunca solo por color.
- Contenido: tipo y estado, título (casual 800), contexto y período, resumen, etiquetas de tecnología, links, y acceso al detalle (toda la tarjeta es clickeable a través del título).
- Los destacados ocupan dos columnas y muestran el resumen más grande.
- Sin portada se ve completa: el bloque de color es la imagen.

### Página de detalle

```
┌──────────────────────────────────────────────┐
│ encabezado en el color del tipo              │
│ tipo · título · resumen · portada si hay     │
╰~~~~~~~~~~~~~~ borde inferior ondulado ~~~~~~~╯
  ┌──────────┐  cuerpo en --superficie, 65 caracteres
  │ ficha    │  títulos casual, código en mono
  │ (etiqueta│
  │ pegada)  │
  └──────────┘
  ← volver a trabajos
```

La ficha (contexto, período, estado, tecnologías, links) va a la izquierda en escritorio y arriba del cuerpo en celular.

## Idiomas

Español e inglés desde la v1. Español en `/` e inglés en `/en/`. Selector de idioma en la navegación, junto al de tema.

## Evitar

Degradés, sombras difusas, fondo negro con neón, todo centrado, la misma tarjeta repetida sin jerarquía, Inter, etiquetas en mayúsculas, `→` agregado a cada link, separadores con punto medio en la interfaz.
