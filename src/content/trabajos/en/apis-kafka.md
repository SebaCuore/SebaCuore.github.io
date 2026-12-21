---
titulo: "APIs communicating through Kafka"
tipo: proyecto
periodo: "2026"
estado: "En curso"
contexto: "Distributed Systems course"
resumen: "Proof of concept of several APIs that communicate asynchronously through Kafka. It simulates the journey of a customer signing up for a service."
tecnologias: [Kafka, REST APIs, Distributed systems]
destacado: false
orden: 30
borrador: false
links: []
---

## What it is

A proof of concept for the Distributed Systems course. Several independent APIs pass events to each other through Kafka instead of calling each other directly.

## Scenario it simulates

A customer signs up for a TV and internet service, and each API handles one part of the process.
