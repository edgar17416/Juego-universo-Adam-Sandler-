# Universo Adam Sandler

Juego web hecho con HTML, CSS y JavaScript (un solo archivo: `index.html`). Gráficos pixel art generados con canvas.

## Cómo correrlo
Abre el enlace de GitHub Pages del repositorio, o abre `index.html` en cualquier navegador.

## Casos de uso

| ID | Caso de uso | Actor | Dónde está en `index.html` |
|---|---|---|---|
| CU001 | Iniciar sesión | Jugador, Admin | `render()` (login) y `login()` |
| CU002 | Explorar películas | Jugador | `playView()`, `start()` y los minijuegos en `G` |
| CU003 | Guardar partida | Jugador | `save()` y `finish()` (incluido por CU002) |
| CU004 | Desbloquear personajes | Jugador | `charsView()` |
| CU005 | Realizar pago | Jugador | `pay()` (incluido por CU004) |
| CU006 | Administrar contenido | Admin | `admView()` |

Relaciones `<<include>>`: Explorar películas incluye Guardar partida; Desbloquear personajes incluye Realizar pago.

## Minijuegos
- Golf de Happy: frena la barra en la zona verde.
- Universidad de Billy: examen de cálculos rápidos.
- Estadio del Aguador: carrera, esquiva 🧱 y recoge 🏈.
- Mundo de Nicky: topos, toca 😈 y evita 😇.

## Cuentas
- Admin de prueba: `admin` / `admin123`
- Los jugadores se registran desde la pantalla de inicio.

## Notas
- Los datos se guardan en el `localStorage` del navegador.
- El pago es simulado; no se cobra dinero real.
