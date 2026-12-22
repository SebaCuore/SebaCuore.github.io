---
titulo: "PRAISE: ColorAgent, agents competing for territory"
tipo: investigacion
periodo: "2026"
estado: "Finalizado"
contexto: "GIICOS research group"
resumen: "I designed and built ColorAgent, a turn-based territory game where up to four agents compete on a grid. I developed the environment, the agent with its sensors and actuator, and the turn-based simulation using threads."
tecnologias: [Python, Intelligent agents, Multi-agent systems, Concurrent programming, Simulation]
destacado: true
orden: 10
borrador: false
portada: ../imagenes/praise-tablero.png
portadaAlt: "Illustration of a ColorAgent game: a grid with the territory of three agents in yellow, pink and teal, the trail each one leaves outside its zone, and each agent's current position."
links: []
---

## What it's about

PRAISE is the GIICOS group's agent framework. The year before, I had used it to build the 8-puzzle, with a single agent acting on the board until it reached the solution. This year I wanted an environment with **several agents competing at the same time**, to see how what one does affects the others.

That's how **ColorAgent** came about: a territory game inspired by Paper.io. The board is a grid and each agent has a color:

- Outside its zone, the agent leaves a **trail** of its color, which is vulnerable.
- If another agent steps on that trail, the trail's owner **loses**.
- When it returns to its territory, the trail is **consolidated** and becomes its own.
- If an agent moves onto the cell where another one is standing, the one that moved loses.
- The **last agent standing** wins.

## What I did

I built the whole project:

- The **environment** (`ColorWorldEnvironment`), which keeps the board state, validates every action and applies the rules.
- The **agent** (`ColorAgent`), with three sensors (position, board and status) and a movement actuator.
- The **turn-based simulation**: agents play one at a time, in a fixed order, using threads and messages.
- The **console renderer**, which shows the board after every action.

![ColorAgent diagram: the agent queries the environment through its sensors (LocationSensor, BoardSensor and StatusSensor) and acts through MoverActuator; the environment passes a board snapshot to the console renderer.](../imagenes/praise-arquitectura-en.svg)

## How it works

The agent's cycle is perceive, decide, act. The sensors ask the environment for a property with `get_property()`, and the actuator turns a direction into a call to `take_action()`.

When an agent moves, the environment first checks whether it ran into another agent, and only then whether it stepped on a trail:

```python
def _handle_move(self, agent_id: int, direction: str) -> None:
    ...  # picks the method for the direction and moves the agent
    location = self._location_of(agent_id)
    if self._agent_collision(agent_id, location):
        return
    self._trail_collision(agent_id, location)
    self._paint_location(agent_id)
```

The order matters: a standing agent is always at the end of its own trail. If the trail were checked first, in a head-on collision the agent that stood still would lose, which is the opposite of the rule.

After every action, the environment builds a **snapshot of the state** using copies of its data. If it sent the originals, the snapshot would change on its own, and with threads the renderer could be reading it right when the environment modifies it.

## Decisions that changed along the way

The first version closely followed the initial proposal. Over the year, each concrete problem made me revisit a decision:

- **The agent stopped choosing where to start.** The environment now assigns each agent a free corner, with a 3×3 base. That's why the board needs at least 4×4 cells.
- **Losing stopped meaning leaving the simulation.** A defeated agent stays, with its status set to false, and its territory and trail are freed.
- **Perception went from local to full**, to keep things simple. Going back to a partial view means changing a single function, without touching the sensors or the agent.
- **Colors are now validated.** Two agents with the same color shared territory, and when one lost, the other's base was erased too.
- **The simulation went from a simple loop to turns with threads and messages.**

To meet the deadlines, filling the enclosed area, elimination by enclosure and winning by conquering the whole map were left out. Today the agent's function picks a random direction: the priority was getting the environment and the simulation working end to end.

## What I learned

I thought the hardest part would be the game logic. What took the most work was understanding **which responsibilities belong to the environment and which to the agent**, what "losing" means inside a simulation, what each agent sees, and how several agents running at the same time are coordinated.

I also learned a lot about Python and concurrent programming: the difference between copying an object and giving it another name, why you shouldn't modify a list while iterating over it, and that with threads the hardest bugs aren't the ones that crash the program but the ones that leave it hanging without showing anything.

## Next steps

- An **intelligent agent**: first a reactive one, with rules like returning to base when the trail gets long, and then a utility-based one.
- The **full consolidation rules**: filling the enclosed area and elimination by enclosure.
- A **performance measure**: counting each agent's cells to compare strategies.
- **Local perception**, to study how behavior changes with less information.
- A **graphical renderer** with PyGame.
