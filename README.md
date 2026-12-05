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

## Planificador Ruta Paisa v0.1

### Descripción del proyecto

Planificador Ruta Paisa es un proyecto académico desarrollado en JavaScript para aplicar estructuras de datos y algoritmos en la organización de una red simplificada de transporte.

El proyecto utiliza árboles generales y árboles binarios de búsqueda para representar y consultar estaciones del sistema.

En esta versión se amplía el índice de estaciones con consultas por código, mínimo, máximo y rangos, además de un análisis del efecto del orden de inserción sobre el rendimiento de un árbol binario de búsqueda.

### Tecnologías utilizadas

- JavaScript.
- Node.js.
- Git y GitHub.
- Estructuras de datos: árboles generales y árboles binarios de búsqueda.

### Estructura del proyecto

```text
ruta_paisa_planificador/
├── src/
│   ├── NodoArbol.js
│   ├── red.js
│   ├── ArbolBusqueda.js
│   └── indice.js
├── bitacora.md
└── README.md
```

### Instalación y ejecución

Se necesita tener Node.js instalado.

Clonar el repositorio:

```bash
git clone https://github.com/ST1Uon3/ruta_paisa_planificador-
```

Entrar al directorio:

```bash
cd ruta_paisa_planificador
```

Ejecutar la representación de la red:

```bash
node src/red.js
```

Ejecutar el índice de estaciones y sus consultas:

```bash
node src/indice.js
```

### Consultas soportadas por el índice

La clase `ArbolBusqueda` ofrece las siguientes operaciones:

| Método | Descripción |
|---|---|
| `insertar(codigo, estacion)` | Agrega una estación al árbol. |
| `buscar(codigo)` | Busca una estación y registra las comparaciones. |
| `minimo()` | Devuelve el nodo con el menor código. |
| `maximo()` | Devuelve el nodo con el mayor código. |
| `rango(desde, hasta)` | Devuelve las estaciones comprendidas en un intervalo. |
| `inorden(callback)` | Recorre las estaciones en orden ascendente. |
| `preorden(callback)` | Recorre primero la raíz y después sus subárboles. |
| `postorden(callback)` | Recorre los hijos antes que la raíz. |
| `altura()` | Calcula la altura del árbol en aristas. |
| `contarHojas()` | Cuenta los nodos que no tienen hijos. |

### Ejemplos de consultas

Primera estación:

```javascript
const primera = indice.minimo();
console.log(primera.estacion);
```

Última estación:

```javascript
const ultima = indice.maximo();
console.log(ultima.estacion);
```

Estaciones de la zona norte:

```javascript
const zonaNorte = indice.rango(10, 30);

zonaNorte.forEach((nodo) => {
    console.log(nodo.codigo, nodo.estacion);
});
```

### Rendimiento del índice

El rendimiento de un árbol binario de búsqueda depende de su altura y de la distribución de sus nodos.

- Un árbol equilibrado permite búsquedas e inserciones de aproximadamente O(log n).
- Un árbol degenerado puede requerir O(n) operaciones en el peor caso.

La versión 0.1 incluye una prueba que demuestra cómo la inserción ascendente de los códigos convierte el ABB en una estructura lineal de 20 niveles.

### Versión

**v0.1 — Índice de estaciones consultable**

Esta versión incorpora consultas de mínimo, máximo y rango, un reporte de consultas y un análisis del árbol degenerado.

### Próxima etapa

En el siguiente MiniReto se implementará un grafo para representar las conexiones entre estaciones y las relaciones entre diferentes líneas de transporte.

## Planificador de viajes — v0.2

Ruta Paisa incorpora un planificador de viajes ejecutable desde la terminal. Recibe los códigos de las estaciones de origen y destino, valida su existencia y calcula una ruta con el menor número de conexiones utilizando BFS.

El resultado presenta los nombres y códigos de las estaciones, las líneas utilizadas y los transbordos necesarios.

### Requisitos

- Node.js instalado.
- Proyecto descargado o clonado.
- Ejecutar los comandos desde la carpeta raíz del proyecto.

### Ejecución

Consulta básica:

```bash
node src/planificador.js 10 59
```

Consultar Santo Domingo a Poblado:

```bash
node src/planificador.js 29 70
```

Consultar La Estrella a Floresta:

```bash
node src/planificador.js 90 58
```

### Cerrar estaciones

El parámetro `--cerradas` permite excluir estaciones del recorrido.

Cerrar Estadio:

```bash
node src/planificador.js 29 70 --cerradas 56
```

Cerrar varias estaciones:

```bash
node src/planificador.js 10 59 --cerradas 56,40
```

Si las estaciones cerradas impiden completar el viaje, el programa informa que no existe una ruta disponible.

### Funcionalidades

- Validación de estaciones mediante árbol binario de búsqueda.
- Representación de la red mediante un grafo no dirigido.
- Conexiones etiquetadas con las líneas de transporte.
- Búsqueda de rutas mínimas mediante BFS.
- Reconstrucción del camino mediante un mapa de padres.
- Detección y presentación de transbordos.
- Simulación de cierres de estaciones.
- Mensajes claros para códigos inexistentes y destinos inalcanzables.

### Estructuras de datos utilizadas

| Estructura | Función |
|---|---|
| Árbol general | Organización jerárquica de la red |
| Árbol binario de búsqueda | Índice y validación de estaciones |
| Grafo | Conexiones y líneas de transporte |
| Cola | Recorrido BFS |
| Pila | Recorrido DFS iterativo |
| Set | Control de estaciones visitadas y cerradas |
| Map | Padres de BFS y etiquetas de conexiones |

### Archivos principales

```text
src/
├── NodoArbol.js
├── red_arbol.js
├── ArbolBusqueda.js
├── Grafo.js
├── red.js
└── planificador.js
```

### Versión

**v0.2 — Planificador de viajes Ruta Paisa**

Esta versión integra el índice de estaciones y el grafo de transporte para ofrecer consultas de rutas desde la terminal, incluyendo líneas, transbordos y estaciones cerradas.


---

Proyecto académico — Algoritmia 2  
Semana 4 — Ruta Paisa