# Ruta Paisa — Planificador de rutas de transporte

## 1. Descripción del proyecto

**Ruta Paisa** es un sistema de planificación de rutas para una red de transporte urbano. Su propósito es facilitar la consulta de recorridos entre estaciones, identificar rutas alternativas cuando existen cierres, analizar estaciones críticas y validar planes de mantenimiento.

El proyecto integra diferentes estructuras de datos y algoritmos para resolver problemas relacionados con la organización, búsqueda y conectividad de una red de transporte.

Esta versión corresponde a **v1.0**, que reúne las funcionalidades desarrolladas durante los doce MiniRetos del proyecto.

## 2. Problema que resuelve

En una red de transporte urbano es necesario conocer cómo desplazarse entre dos estaciones, qué alternativas existen cuando una estación está cerrada y cuáles estaciones pueden afectar significativamente la conectividad del sistema.

También es importante organizar la información de las estaciones y establecer un orden correcto para ejecutar actividades de mantenimiento que tienen dependencias entre sí.

Ruta Paisa aborda estos problemas mediante árboles binarios de búsqueda, grafos, recorridos BFS y DFS, análisis de componentes conexos y ordenamiento topológico.

## 3. Funcionalidades principales

### 3.1. Consulta de rutas

Permite encontrar una ruta entre dos estaciones utilizando el algoritmo de búsqueda en anchura (BFS).

El sistema presenta:

- Estaciones que conforman el recorrido.
- Número total de conexiones.
- Línea correspondiente a cada tramo.
- Transbordos necesarios.
- Mensajes cuando una estación no existe o no hay una ruta disponible.

### 3.2. Gestión de cierres

Permite indicar estaciones cerradas para que el algoritmo de búsqueda evite utilizarlas.

Si existe un recorrido alternativo, el sistema lo presenta. Si el origen o destino está cerrado, informa que no es posible realizar la consulta.

### 3.3. Listado ordenado de estaciones

Utiliza un árbol binario de búsqueda (ABB) para almacenar y consultar las estaciones por código.

El recorrido inorden permite presentar las estaciones en orden ascendente.

### 3.4. Consulta por rango de códigos

Permite consultar las estaciones cuyos códigos se encuentran dentro de un intervalo determinado.

La búsqueda aprovecha la organización del árbol binario para evitar recorrer innecesariamente todos sus nodos.

### 3.5. Análisis de estaciones críticas

Identifica estaciones cuya eliminación incrementa el número de componentes conexos de la red.

Este análisis permite reconocer puntos cuya interrupción puede dividir la red y afectar la movilidad.

### 3.6. Validación del mantenimiento

Representa las tareas de mantenimiento mediante un grafo dirigido.

El sistema permite:

- Detectar ciclos en el plan original.
- Identificar dependencias entre tareas.
- Evaluar un plan corregido.
- Obtener un orden topológico válido cuando no existen ciclos.

## 4. Tecnologías y conceptos utilizados

- **JavaScript:** lenguaje de programación.
- **Node.js:** entorno de ejecución.
- **CommonJS:** organización e importación de módulos.
- **Árbol binario de búsqueda:** almacenamiento y consulta ordenada.
- **Grafos no dirigidos:** representación de la red de transporte.
- **Grafos dirigidos:** representación de dependencias de mantenimiento.
- **BFS:** búsqueda de rutas con el menor número de conexiones.
- **DFS:** exploración de grafos y análisis de conectividad.
- **Ordenamiento topológico:** organización de tareas dependientes.

## 5. Estructura del proyecto

```text
ruta_paisa_planificador/
│
├── src/
│   ├── estructuras/
│   │   ├── ArbolBusqueda.js
│   │   ├── cola.js
│   │   ├── Grafo.js
│   │   ├── GrafoDirigido.js
│   │   └── NodoArbol.js
│   │
│   ├── dominio/
│   │   ├── indice.js
│   │   ├── mantenimiento.js
│   │   ├── planificador.js
│   │   ├── red.js
│   │   └── red_arbol.js
│   │
│   ├── retos/
│   │   ├── duplicados.js
│   │   └── demanda.js
│   │
│   └── planificador.js
│
├── pruebas/
│   └── todo.js
│
└── README.md
```

### Responsabilidad de las carpetas

**`src/estructuras/`**

Contiene las implementaciones de las estructuras de datos utilizadas por el proyecto: árboles, grafos y cola.

**`src/dominio/`**

Contiene la lógica principal del sistema: construcción del índice, creación de la red, planificación de rutas y validación del mantenimiento.

**`src/retos/`**

Agrupa soluciones y ejercicios desarrollados durante los MiniRetos.

**`pruebas/`**

Contiene las pruebas automatizadas para verificar el funcionamiento de las funcionalidades principales.

## 6. Instalación y ejecución

### Requisitos

- Node.js instalado.
- Git para obtener el repositorio.

No se requieren dependencias externas para ejecutar las funcionalidades descritas.

### Obtener el proyecto

```powershell
git clone https://github.com/ST1Uon3/ruta_paisa_planificador-.git
cd ruta_paisa_planificador-
```

### Ejecutar el planificador

```powershell
node src/planificador.js
```

El comando anterior muestra la ayuda con las opciones disponibles.

### Consultar una ruta

```powershell
node src/planificador.js 10 59
```

### Consultar una ruta con una estación cerrada

```powershell
node src/planificador.js 29 70 --cerradas 56
```

### Listar las estaciones

```powershell
node src/planificador.js --listar
```

### Consultar un rango de códigos

```powershell
node src/planificador.js --rango 10 30
```

### Analizar estaciones críticas

```powershell
node src/planificador.js --criticas
```

### Validar el mantenimiento

```powershell
node src/planificador.js --mantenimiento
```

## 7. Pruebas automatizadas

El proyecto dispone de un archivo de pruebas que verifica las cinco funcionalidades principales.

Para ejecutarlas:

```powershell
node pruebas/todo.js
```

Las pruebas contemplan:

- Rutas normales y alternativas.
- Estaciones inexistentes y cerradas.
- Listados ordenados y códigos únicos.
- Rangos válidos, invertidos y con datos no enteros.
- Identificación y orden de estaciones críticas.
- Detección de ciclos y validación del orden topológico.

**Resultado de validación de la versión v1.0:**

- Pruebas ejecutadas: 16.
- Pruebas aprobadas: 16.
- Pruebas fallidas: 0.

## 8. Decisiones técnicas y complejidad

| Problema | Estructura o algoritmo | Alternativa descartada | Complejidad temporal | Justificación |
|---|---|---|---|---|
| Buscar estaciones por código | Árbol binario de búsqueda | Recorrido lineal de una lista | Promedio O(log n), peor caso O(n) | Mantiene los datos organizados y permite búsquedas eficientes cuando el árbol está equilibrado. |
| Listar estaciones ordenadas | Recorrido inorden del ABB | Ordenar una lista en cada consulta | O(n) | El recorrido inorden entrega directamente los códigos en orden ascendente. |
| Consultar estaciones por rango | Búsqueda por rango en ABB | Recorrer todas las estaciones | O(h + k), según la poda y los resultados encontrados | Evita explorar ramas que no pueden contener códigos del intervalo solicitado. |
| Encontrar rutas entre estaciones | BFS en grafo no dirigido | DFS o búsqueda exhaustiva | O(V + E) | BFS encuentra una ruta con el menor número de conexiones en un grafo no ponderado. |
| Evitar estaciones cerradas | BFS con conjunto de estaciones bloqueadas | Eliminar y reconstruir conexiones del grafo | O(V + E) | Permite excluir estaciones temporalmente sin modificar la estructura original. |
| Identificar estaciones críticas | Análisis de componentes conexos | Evaluar únicamente el grado de cada estación | O(V(V + E)) en la implementación actual | Comprueba si retirar una estación incrementa la cantidad de componentes de la red. |
| Validar dependencias de mantenimiento | Grafo dirigido, detección de ciclos y ordenamiento topológico | Orden manual de tareas | O(V + E) | Permite detectar dependencias circulares y construir un orden válido de ejecución. |
| Administrar los recorridos BFS | Cola | Arreglo con eliminación del primer elemento | O(1) por operación de cola, con implementación enlazada | Facilita administrar los nodos pendientes de exploración sin desplazar elementos. |

**Convenciones de complejidad:**

- V: cantidad de vértices o estaciones.
- E: cantidad de aristas o conexiones.
- n: cantidad de elementos almacenados en el árbol.
- h: altura del árbol.
- k: cantidad de resultados encontrados en una consulta por rango.

## 9. Alcance y mejoras futuras

La versión actual proporciona un planificador funcional basado en estructuras de datos y algoritmos fundamentales.

Entre las mejoras que podrían incorporarse posteriormente están:

- Considerar tiempos de desplazamiento y distancias reales.
- Implementar algoritmos para grafos ponderados, como Dijkstra.
- Incorporar cierres programados y temporales.
- Construir una interfaz gráfica para visualizar las rutas.
- Mejorar el análisis de estaciones críticas mediante algoritmos especializados de puntos de articulación.
- Permitir actualizar estaciones, líneas y conexiones sin modificar directamente el código fuente.

## 10. Conclusión

Ruta Paisa integra los conocimientos desarrollados durante los doce MiniRetos en una aplicación que representa una problemática de transporte urbano.

El proyecto demuestra cómo seleccionar y combinar estructuras de datos y algoritmos según las necesidades de cada problema, considerando tanto su funcionamiento como su complejidad computacional.

La versión 1.0 consolida las funcionalidades de consulta de rutas, organización de estaciones, análisis de conectividad y planificación de mantenimiento, acompañadas de pruebas automatizadas para verificar su comportamiento.
