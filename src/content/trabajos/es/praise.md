---
titulo: "PRAISE: ColorAgent, agentes que compiten por territorio"
tipo: investigacion
periodo: "2026"
estado: "Finalizado"
contexto: "Grupo de investigación GIICOS"
resumen: "Diseñé e implementé ColorAgent, un juego de territorio por turnos donde hasta cuatro agentes compiten en una grilla. Desarrollé el entorno, el agente con sus sensores y su actuador, y la simulación por turnos con hilos."
tecnologias: [Python, Agentes inteligentes, Sistemas multiagente, Programación concurrente, Simulación]
destacado: true
orden: 10
borrador: false
portada: ../imagenes/praise-tablero.png
portadaAlt: "Ilustración de una partida de ColorAgent: una grilla con el territorio de tres agentes en amarillo, rosa y turquesa, el rastro que deja cada uno fuera de su zona y la posición actual de cada agente."
links: []
---

## De qué se trata

PRAISE es el framework de agentes del grupo GIICOS. El año anterior había hecho con él el 8-puzzle, con un único agente que actuaba sobre el tablero hasta llegar a la solución. Este año quise un entorno con **varios agentes que compiten al mismo tiempo**, para ver cómo lo que hace uno afecta a los demás.

Así nació **ColorAgent**, un juego de territorio inspirado en Paper.io. El tablero es una grilla y cada agente tiene un color:

- Fuera de su zona, el agente deja un **rastro** de su color, que es vulnerable.
- Si otro agente pisa ese rastro, el dueño del rastro **pierde**.
- Cuando vuelve a su territorio, el rastro se **consolida** y pasa a ser suyo.
- Si un agente se mueve a la celda donde está parado otro, pierde el que se movió.
- Gana el **último agente que queda en pie**.

## Qué hice

Hice el proyecto completo:

- El **entorno** (`ColorWorldEnvironment`), que guarda el estado del tablero, valida cada acción y aplica las reglas.
- El **agente** (`ColorAgent`), con tres sensores (posición, tablero y estado) y un actuador de movimiento.
- La **simulación por turnos**: los agentes juegan de a uno, en un orden fijo, con hilos y mensajes.
- El **renderer en consola**, que muestra el tablero después de cada acción.

![Diagrama de ColorAgent: el agente consulta al entorno con sus sensores (LocationSensor, BoardSensor y StatusSensor) y actúa con MoverActuator; el entorno le pasa una foto del tablero al renderer en consola.](../imagenes/praise-arquitectura-es.svg)

## Cómo funciona

El ciclo del agente es percibir, decidir y actuar. Los sensores le preguntan al entorno por una propiedad con `get_property()`, y el actuador traduce una dirección en una llamada a `take_action()`.

Cuando un agente se mueve, el entorno primero revisa si chocó con otro agente y recién después si pisó un rastro:

```python
def _handle_move(self, agent_id: int, direction: str) -> None:
    ...  # elige el método según la dirección y mueve al agente
    location = self._location_of(agent_id)
    if self._agent_collision(agent_id, location):
        return
    self._trail_collision(agent_id, location)
    self._paint_location(agent_id)
```

El orden importa: el agente que está quieto siempre está parado al final de su propio rastro. Si se revisara primero el rastro, en un choque de frente perdería el que estaba quieto, que es lo contrario de la regla.

Después de cada acción, el entorno arma una **foto del estado** con copias de sus datos. Si mandara los originales, la foto cambiaría sola, y con hilos el renderer podría estar leyéndola justo cuando el entorno la modifica.

## Decisiones que cambiaron en el camino

La primera versión seguía de cerca la propuesta inicial. A lo largo del año, cada problema concreto me obligó a revisar una decisión:

- **El agente dejó de elegir dónde empezar.** Ahora el entorno asigna una esquina libre a cada agente, con una base de 3×3. Por eso el tablero necesita al menos 4×4 celdas.
- **Perder dejó de significar salir de la simulación.** El agente derrotado queda marcado con su estado en falso, y su territorio y su rastro se liberan.
- **La percepción pasó de local a completa**, para simplificar. Volver a una vista parcial es cambiar una sola función, sin tocar los sensores ni el agente.
- **Los colores pasaron a validarse.** Dos agentes con el mismo color compartían territorio, y cuando uno perdía se borraba también la base del otro.
- **La simulación pasó de un loop simple a turnos con hilos y mensajes.**

Para cumplir los plazos quedaron afuera el pintado del área encerrada, la eliminación por encierro y la victoria por conquistar todo el mapa. Hoy la función del agente elige una dirección al azar: la prioridad era que el entorno y la simulación funcionaran de punta a punta.

## Qué aprendí

Pensaba que lo más difícil iba a ser la lógica del juego. Lo que más trabajo me llevó fue entender **qué responsabilidades tiene el entorno y cuáles el agente**, qué significa "perder" dentro de una simulación, qué ve cada agente y cómo se coordinan varios agentes que corren al mismo tiempo.

También aprendí bastante de Python y de programación concurrente: la diferencia entre copiar un objeto y darle otro nombre, por qué no conviene modificar una lista mientras se la recorre, y que con hilos los errores más difíciles no son los que cortan el programa sino los que lo dejan colgado sin mostrar nada.

## Próximos pasos

- Un **agente inteligente**: primero reactivo, con reglas como volver a la base cuando el rastro es largo, y después uno basado en utilidad.
- Las **reglas de consolidación completas**: pintar el área encerrada y eliminar por encierro.
- Una **medida de rendimiento**: contar las celdas de cada agente para comparar estrategias.
- **Percepción local**, para estudiar cómo cambia el comportamiento con menos información.
- Un **renderer gráfico** con PyGame.
