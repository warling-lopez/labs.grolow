# Grolow Labs (`labs.grolow.com`)

Laboratorio abierto de **Grolow Studio**: experimentos públicos, demos, herramientas gratuitas y juegos web jugables en el navegador.

## Rutas principales

- `/` — Portada de Grolow Labs y catálogo filtrable de experimentos
- `/games` — Lista de juegos y prototipos
- `/games/simulation` — Reproductor web de **Simulación** (Godot 4.7.2 / WebGL 2)

## Notas sobre `Simulación`

El paquete `index.pck` (118.4 MB) está dividido en 3 partes (`index.pck.part1..3` de 39.5 MiB c/u) dentro de `public/games/simulation/` para cumplir el límite de 100 MB por archivo de GitHub y Vercel Hobby. `public/games/simulation/index.html` las reensambla en streaming nativo para Godot.

## Desarrollo local

```bash
npm install
npm run dev
```
