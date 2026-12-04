# Ruta Paisa — Planificador de Rutas

Proyecto académico de Algoritmia 2 correspondiente a la Semana 4. Su propósito es modelar y analizar una red simplificada de transporte mediante estructuras de datos y algoritmos.

## MiniReto 1 — Árbol general

En este primer reto se representa la jerarquía de la red piloto de Ruta Paisa mediante un árbol general.

La estructura contiene:

- Una raíz: Red Ruta Paisa.
- Tres líneas: A, B y K.
- Veintidós apariciones de estaciones.
- Tres servicios: bicicletas públicas, ascensor y parqueadero.

## Tecnologías

- Node.js
- JavaScript
- Git
- GitHub

## Estructura del proyecto

```text
ruta-paisa-planificador/
├── src/
│   ├── NodoArbol.js
│   └── red.js
├── bitacora.md
└── README.md
```

## Ejecución

Se requiere tener Node.js instalado.

Desde la carpeta principal del proyecto, ejecutar:

```bash
node src/red.js
```

El programa imprime la jerarquía de la red y muestra los resultados de las funciones recursivas.

## Funciones implementadas

| Función | Descripción |
|---|---|
| `imprimirArbol` | Imprime el árbol con sangría por nivel |
| `contarNodos` | Cuenta todos los nodos |
| `contarHojas` | Cuenta los nodos sin hijos |
| `altura` | Calcula la altura del árbol |

## Resultados esperados

| Indicador | Resultado |
|---|---:|
| Líneas | 3 |
| Apariciones de estaciones | 22 |
| Servicios | 3 |
| Nodos totales | 29 |
| Hojas | 23 |
| Altura en aristas | 3 |
| Niveles | 4 |

## Decisión técnica: árbol general frente a grafo

El árbol general permite representar la jerarquía de líneas, estaciones y servicios. Sin embargo, las estaciones San Antonio y Caribe aparecen en más de una línea.

Como un nodo de árbol solo puede tener un padre, en este ejercicio se representan esas apariciones mediante nodos independientes.

Para modelar una red de transporte con estaciones compartidas, transbordos y conexiones entre líneas, una estructura de grafo sería más apropiada.

## Documentación

El desarrollo, la representación gráfica, las pruebas y el análisis conceptual se encuentran en `bitacora.md`.

## Estado del proyecto

- [x] Estructura inicial del proyecto.
- [x] Clase NodoArbol.
- [x] Construcción del árbol general.
- [x] Funciones recursivas.
- [x] Documentación del MiniReto 1.
- [x] Verificación local.
- [x] Publicación en GitHub.

## MiniReto 2 — Árbol binario de búsqueda

Se implementó un árbol binario de búsqueda para indexar las estaciones de Ruta Paisa mediante sus códigos numéricos.

### Características

- Inserción de estaciones por código.
- Búsqueda de estaciones mediante comparación de claves.
- Rechazo de códigos duplicados.
- Conteo de comparaciones realizadas.
- Manejo de búsquedas sin resultado.

### Archivo

```text
src/
├── NodoArbol.js
├── red.js
└── ArbolBusqueda.js
```

### Ejecución

```bash
node src/ArbolBusqueda.js
```

### Complejidad

| Operación | Caso promedio | Peor caso |
|---|---|---|
| Inserción | O(log n) | O(n) |
| Búsqueda | O(log n) | O(n) |

La complejidad depende de la altura del árbol. Si queda desbalanceado, puede comportarse como una lista enlazada.

### Política de claves duplicadas

No se permiten códigos repetidos. El método `insertar` devuelve `false` si la clave ya está registrada y conserva la estación original.

### Pruebas realizadas

| Código | Estación | Comparaciones |
|---:|---|---:|
| 50 | San Antonio | 1 |
| 59 | San Javier | 7 |
| 10 | Niquía | 4 |
| 35 | Universidad | 4 |
| 33 | No encontrada | 4 |

Las búsquedas exitosas devuelven el código, el nombre de la estación y el número de comparaciones. Las búsquedas fallidas devuelven `null` y conservan su contador en `ultimaBusquedaComparaciones`.

## MiniReto 3 — Recorridos del árbol binario

Se implementaron tres recorridos recursivos para procesar el índice de estaciones de Ruta Paisa.

### Recorridos implementados

| Recorrido | Orden | Aplicación |
|---|---|---|
| Inorden | Izquierda, raíz, derecha | Listado ordenado por código |
| Preorden | Raíz, izquierda, derecha | Exportación y reconstrucción del árbol |
| Postorden | Izquierda, derecha, raíz | Procesamiento de hijos antes que el padre |

Los tres métodos reciben un callback que se ejecuta al visitar cada nodo.

### Funciones adicionales

- `altura()`: calcula la altura del árbol en aristas.
- `contarHojas()`: cuenta los nodos sin hijos.
- `representarForma(nodo)`: genera una representación estructural para comparar árboles.

### Resultados

| Indicador | Resultado |
|---|---:|
| Estaciones | 20 |
| Altura real | 6 |
| Altura mínima teórica | 4 |
| Hojas | 8 |
| Nodos procesados en postorden | 20 |
| Reconstrucción con la misma forma | Sí |

### Ejecución

```bash
node src/ArbolBusqueda.js
```

La reconstrucción utiliza el recorrido preorden y vuelve a insertar las estaciones en un árbol nuevo. Se compara recursivamente la estructura de ambos árboles, incluyendo sus posiciones vacías.



---

Proyecto académico — Algoritmia 2  
Semana 4 — Ruta Paisa