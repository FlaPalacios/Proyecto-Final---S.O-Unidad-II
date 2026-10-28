# Simulador de algoritmos de reemplazo de páginas

Simulador web interactivo de los doce algoritmos de reemplazo de páginas, con una
cadena de 30 accesos sobre 3 marcos de memoria. Trabajo de la Unidad II de
Sistemas Operativos.

## Uso

Sitio estático sin dependencias ni compilación. Abrir `index.html` en el
navegador (Chrome, Edge o Firefox); no necesita internet.

## Atajos de teclado

| Tecla | Acción |
| --- | --- |
| ← → | Paso anterior / siguiente |
| espacio | Reproducir o pausar |
| `[` `]` | Bloque anterior / siguiente |
| ↑ ↓ | Cambiar de algoritmo |
| C | Comparar los doce |
| F | Pantalla completa |

## Estructura

- `index.html` — estructura de la interfaz
- `css/estilo.css` — estilos
- `js/datos.js` — simulaciones precalculadas de los doce algoritmos
- `js/app.js` — lógica de la interfaz y la reproducción paso a paso
