# SEMANA 4 — RUTAS PAISA

# DÍA 1 - MINIRETO 1: MODELADO DE LA RED MEDIANTE UN ÁRBOL GENERAL

## 1. Objetivo

Crear una estructura de árbol general para representar la red piloto de Ruta Paisa, utilizando clases, arreglos de hijos y funciones recursivas.

El árbol representa una jerarquía compuesta por una raíz, líneas, estaciones y servicios disponibles en algunas estaciones.

## 2. Estructura del proyecto

```text
ruta-paisa-planificador/
├── src/
│   ├── NodoArbol.js
│   └── red.js
├── bitacora.md
└── README.md
```

## 3. Implementación de NodoArbol

Se creó la clase `NodoArbol`, que contiene:

- `valor`: información que representa el nodo.
- `hijos`: arreglo de nodos descendientes.
- `agregarHijo(nodo)`: método para incorporar un nuevo hijo.

Esta clase permite construir árboles generales, ya que un nodo puede tener cualquier cantidad de hijos.

## 4. Construcción de la red

La raíz del árbol es `Red Ruta Paisa`.

Sus hijos directos son las tres líneas:

- Línea A.
- Línea B.
- Línea K.

Cada línea contiene sus estaciones en el orden indicado por el enunciado.

También se incorporaron los servicios:

- San Antonio, línea A: Bicicletas públicas y Ascensor.
- Poblado, línea A: Parqueadero.

Se representaron las apariciones de estaciones compartidas como nodos independientes dentro de cada línea.

## 5. Representación gráfica del árbol

```text
Red Ruta Paisa                         (Nivel 0)
|
|-- Línea A                            (Nivel 1)
|   |-- Niquía (10)                    (Nivel 2)
|   |-- Bello (20)
|   |-- Caribe (30)
|   |-- Universidad (35)
|   |-- Hospital (40)
|   |-- Parque Berrío (45)
|   |-- San Antonio (50)
|   |   |-- Bicicletas públicas        (Nivel 3)
|   |   |-- Ascensor                  (Nivel 3)
|   |-- Exposiciones (60)
|   |-- Industriales (65)
|   |-- Poblado (70)
|   |   |-- Parqueadero               (Nivel 3)
|   |-- Itagüí (80)
|   |-- La Estrella (90)
|
|-- Línea B                            (Nivel 1)
|   |-- San Antonio (50)               (Nivel 2)
|   |-- Cisneros (52)
|   |-- Suramericana (54)
|   |-- Estadio (56)
|   |-- Floresta (58)
|   |-- San Javier (59)
|
|-- Línea K                            (Nivel 1)
    |-- Caribe (30)                    (Nivel 2)
    |-- Acevedo (25)
    |-- Andalucía (27)
    |-- Santo Domingo (29)
```

## 6. Conceptos del árbol

### Raíz

Es el nodo principal de la estructura. En este ejercicio es `Red Ruta Paisa`.

### Nodos internos

Son aquellos que tienen uno o más hijos:

- Red Ruta Paisa.
- Línea A.
- Línea B.
- Línea K.
- San Antonio de la línea A.
- Poblado de la línea A.

Total: 6 nodos internos.

### Hojas

Son los nodos que no tienen hijos.

En este ejercicio hay 23 hojas, incluyendo las estaciones sin servicios y los tres servicios disponibles.

### Niveles

Los niveles indican la distancia de cada nodo respecto a la raíz:

- Nivel 0: raíz.
- Nivel 1: líneas.
- Nivel 2: estaciones.
- Nivel 3: servicios.

La estructura tiene 4 niveles.

### Altura

La altura se mide desde la raíz hasta la hoja más profunda, contando las aristas recorridas.

La altura del árbol es 3.

## 7. Funciones recursivas implementadas

### imprimirArbol(nodo, nivel)

Recorre los nodos e imprime cada elemento con una sangría proporcional a su nivel.

### contarNodos(nodo)

Cuenta el nodo actual y suma recursivamente todos sus descendientes.

### contarHojas(nodo)

Identifica los nodos que no tienen hijos y cuenta cuántos existen.

### altura(nodo)

Calcula la mayor profundidad desde un nodo hasta una hoja. Una hoja tiene altura cero.

## 8. Resultados de las pruebas

Comando ejecutado:

```bash
node src/red.js
```

Resultados esperados:

| Indicador | Resultado |
|---|---:|
| Apariciones de estaciones | 22 |
| Servicios | 3 |
| Líneas | 3 |
| Nodos totales | 29 |
| Nodos internos | 6 |
| Hojas | 23 |
| Altura en aristas | 3 |
| Niveles | 4 |

## 9. Análisis: problema de las estaciones compartidas

San Antonio aparece en las líneas A y B, mientras que Caribe aparece en las líneas A y K.

Esto evidencia una limitación del árbol: cada nodo, excepto la raíz, tiene un único padre.

Si una estación debe ser compartida por varias líneas, representarla como un único nodo con varios padres rompe la propiedad de árbol.

En este ejercicio se duplicaron las apariciones de San Antonio y Caribe para conservar la jerarquía de cada línea.

### Estructura alternativa

Una estructura más apropiada sería un **grafo**, porque permite representar estaciones compartidas y conexiones entre diferentes líneas sin duplicar su identidad.

En un grafo, las estaciones serían vértices y las conexiones entre ellas serían aristas. Esto facilitaría representar transbordos, recorridos y estaciones pertenecientes a varias líneas.

## 10. Conclusiones

El ejercicio permitió comprender cómo se construye un árbol general mediante clases y arreglos de hijos.

También permitió aplicar recorridos recursivos para imprimir, contar nodos, identificar hojas y calcular la altura.

Finalmente, se identificó que una red de transporte real se representa mejor mediante un grafo, debido a sus conexiones y estaciones compartidas.

## 11. Verificación del reto

- [x] Crear el proyecto y su estructura inicial.
- [x] Implementar la clase NodoArbol.
- [x] Construir la raíz y las tres líneas.
- [x] Incorporar las 22 apariciones de estaciones.
- [x] Agregar los tres servicios.
- [x] Implementar impresión recursiva.
- [x] Implementar conteo recursivo de nodos.
- [x] Implementar conteo recursivo de hojas.
- [x] Implementar cálculo recursivo de altura.
- [x] Dibujar el árbol e identificar sus niveles.
- [x] Explicar el problema de las estaciones compartidas.
- [x] Ejecutar y verificar las pruebas en el entorno local.
- [x] Crear el repositorio público y conectarlo.
- [x] Registrar los commits y subirlos a GitHub.

# DÍA 1 - MINIRETO 2: ÁRBOL BINARIO DE BÚSQUEDA DE ESTACIONES

## 1. Objetivo

Implementar un árbol binario de búsqueda para indexar las estaciones de Ruta Paisa mediante sus códigos numéricos y permitir búsquedas eficientes.

## 2. Dibujo del árbol antes de la implementación

El árbol se construye insertando las estaciones en el orden indicado en el enunciado. Los códigos menores quedan a la izquierda y los mayores a la derecha.

50 San Antonio
├── 30 Caribe
│   ├── 20 Bello
│   │   ├── 10 Niquía
│   │   └── 25 Acevedo
│   │       └── 27 Andalucía
│   │           └── 29 Santo Domingo
│   └── 40 Hospital
│       ├── 35 Universidad
│       └── 45 Parque Berrío
└── 70 Poblado
    ├── 60 Exposiciones
    │   ├── 52 Cisneros
    │   │   └── 56 Estadio
    │   │       ├── 54 Suramericana
    │   │       └── 58 Floresta
    │   │           └── 59 San Javier
    │   └── 65 Industriales
    └── 80 Itagüí
        └── 90 La Estrella

### 2.1. Observación del dibujo

El árbol tiene como raíz el código 50, correspondiente a San Antonio.

La estructura respeta la propiedad de orden:

- Todos los códigos del subárbol izquierdo de un nodo son menores.
- Todos los códigos del subárbol derecho son mayores.
- No se admiten códigos duplicados.

## 3. Profundidad de las estaciones

La profundidad se cuenta desde la raíz, cuyo nivel es 0. El número de comparaciones para encontrar una estación es igual a su profundidad más uno.

| Código | Estación | Profundidad | Comparaciones |
|---:|---|---:|---:|
| 50 | San Antonio | 0 | 1 |
| 30 | Caribe | 1 | 2 |
| 70 | Poblado | 1 | 2 |
| 20 | Bello | 2 | 3 |
| 40 | Hospital | 2 | 3 |
| 60 | Exposiciones | 2 | 3 |
| 80 | Itagüí | 2 | 3 |
| 10 | Niquía | 3 | 4 |
| 25 | Acevedo | 3 | 4 |
| 35 | Universidad | 3 | 4 |
| 45 | Parque Berrío | 3 | 4 |
| 52 | Cisneros | 3 | 4 |
| 65 | Industriales | 3 | 4 |
| 90 | La Estrella | 3 | 4 |
| 27 | Andalucía | 4 | 5 |
| 54 | Suramericana | 4 | 5 |
| 56 | Estadio | 5 | 6 |
| 29 | Santo Domingo | 5 | 6 |
| 58 | Floresta | 6 | 7 |
| 59 | San Javier | 7 | 8 |

**Nota:** la profundidad de San Javier es 6, por lo que su búsqueda requiere 7 comparaciones. El dibujo y la tabla deben reflejar la misma estructura.

## 4. Estrategia para códigos repetidos

Se decidió rechazar las inserciones con códigos duplicados.

El árbol no admite dos estaciones con la misma clave, porque la búsqueda se realiza mediante el código numérico. Si se intenta insertar un código existente, el método `insertar` devuelve `false` y conserva el registro original.

## 5. Estrategia de búsqueda

La búsqueda comienza en la raíz y compara el código solicitado con el código del nodo actual:

- Si son iguales, se encontró la estación.
- Si el código buscado es menor, continúa por el hijo izquierdo.
- Si es mayor, continúa por el hijo derecho.
- Si llega a un nodo inexistente, la búsqueda termina sin resultado.

Cada nodo visitado representa una comparación.

## 6. Pruebas previstas

| Búsqueda | Resultado esperado | Comparaciones |
|---|---|---:|
| 50 | San Antonio | 1 |
| 59 | San Javier | 7 |
| 10 | Niquía | 4 |
| 35 | Universidad | 4 |
| 33 | No existe (`null`) | 4 |

## 7. Conclusiones

El árbol binario de búsqueda permite organizar las estaciones por código y evitar recorrer secuencialmente todos los registros.

La cantidad de comparaciones depende de la posición del nodo dentro del árbol. Una estación ubicada en la raíz se encuentra con una sola comparación, mientras que una estación más profunda requiere visitar más nodos.

El orden de inserción influye directamente en la forma y profundidad del árbol, por lo que un árbol binario de búsqueda no siempre garantiza una búsqueda logarítmica si queda desbalanceado.

# DÍA 1 - MINIRETO 3: RECORRIDOS DEL ÁRBOL BINARIO DE BÚSQUEDA

## 1. Objetivo

Implementar los recorridos inorden, preorden y postorden sobre el árbol binario de búsqueda de Ruta Paisa.

Además, calcular la altura y la cantidad de hojas, reconstruir el árbol a partir del recorrido preorden y relacionar cada recorrido con una necesidad del planificador.

## 2. Predicción de los recorridos

Antes de ejecutar el programa se calcularon las secuencias a partir del árbol construido en el MiniReto 2.

### 2.1. Inorden

Orden de visita: izquierda, raíz, derecha.

Secuencia esperada:

```text
10, 20, 25, 27, 29, 30, 35, 40, 45, 50,
52, 54, 56, 58, 59, 60, 65, 70, 80, 90
```

### 2.2. Preorden

Orden de visita: raíz, izquierda, derecha.

Secuencia esperada:

```text
50, 30, 20, 10, 25, 27, 29, 40, 35, 45,
70, 60, 52, 56, 54, 58, 59, 65, 80, 90
```

### 2.3. Postorden

Orden de visita: izquierda, derecha, raíz.

Secuencia esperada:

```text
10, 29, 27, 25, 20, 35, 45, 40, 30,
54, 59, 58, 56, 52, 65, 60, 90, 80, 70, 50
```

## 3. Implementación de los recorridos

Se agregaron tres métodos recursivos a la clase `ArbolBusqueda`.

### Inorden

Visita primero el subárbol izquierdo, después el nodo actual y finalmente el subárbol derecho.

Su uso en Ruta Paisa es generar un listado de estaciones ordenado por código para los tableros informativos.

### Preorden

Visita primero el nodo actual, luego el subárbol izquierdo y finalmente el derecho.

Su uso es exportar los códigos en un orden que permita reconstruir el árbol mediante inserciones sucesivas, conservando su forma original.

### Postorden

Visita primero el subárbol izquierdo, después el derecho y finalmente el nodo actual.

Es adecuado para procesar o liberar una estructura porque los hijos se atienden antes que el padre. En JavaScript, la memoria se administra mediante el recolector de basura; el recorrido por sí solo no libera automáticamente los nodos.

## 4. Reconstrucción del árbol

Se utilizó el recorrido preorden para obtener los códigos y nombres de las estaciones.

Después se creó un árbol nuevo y se insertaron los nodos en ese mismo orden.

Para verificar el resultado se comparó recursivamente la estructura de ambos árboles, comprobando:

- Que los códigos de cada posición coincidan.
- Que los hijos izquierdos coincidan.
- Que los hijos derechos coincidan.
- Que las posiciones vacías también coincidan.

Resultado esperado:

```text
¿El árbol reconstruido tiene la misma forma?: true
```

## 5. Conteo de nodos mediante postorden

Se utilizó un callback para incrementar un contador cada vez que se visita un nodo.

El recorrido procesó los 20 nodos del índice.

Resultado:

```text
Nodos procesados en postorden: 20
```

## 6. Altura y cantidad de hojas

### 6.1. Altura real

La altura se mide en aristas y se calcula mediante la mayor altura de los subárboles izquierdo y derecho.

El camino más largo es:

```text
50 → 70 → 60 → 52 → 56 → 58 → 59
```

Este camino tiene 6 aristas.

Altura real: **6**.

### 6.2. Cantidad de hojas

Una hoja es un nodo que no tiene hijo izquierdo ni derecho.

Las hojas identificadas son:

```text
10, 29, 35, 45, 54, 59, 65, 90
```

Cantidad de hojas: **8**.

### 6.3. Altura mínima teórica

Para un árbol binario con 20 nodos, la altura mínima en aristas se calcula mediante:

\[
h_{\min}=\lceil\log_2(n+1)\rceil-1
\]

Sustituyendo:

\[
h_{\min}=\lceil\log_2(21)\rceil-1=4
\]

Un árbol de altura 3 puede almacenar como máximo 15 nodos, por lo que no puede contener los 20 registros.

Comparación:

| Indicador | Resultado |
|---|---:|
| Nodos | 20 |
| Altura real | 6 |
| Altura mínima teórica | 4 |
| Hojas | 8 |

El árbol actual tiene dos aristas más de altura que el mínimo teórico.

## 7. Resultados de las pruebas

Comando:

```bash
node src/ArbolBusqueda.js
```

Resultados esperados:

| Verificación | Resultado |
|---|---|
| Inorden ascendente | Correcto |
| Preorden coincide con la predicción | Correcto |
| Postorden coincide con la predicción | Correcto |
| Total de nodos procesados | 20 |
| Reconstrucción con la misma forma | Sí |
| Altura real | 6 |
| Altura mínima teórica | 4 |
| Hojas | 8 |

## 8. Conclusiones

Los tres recorridos permiten procesar un mismo árbol de maneras diferentes.

Inorden es apropiado para presentar las estaciones ordenadas por código. Preorden permite exportar la información y reconstruir el árbol conservando su estructura cuando se insertan los registros en ese orden. Postorden permite procesar los descendientes antes que sus padres, una propiedad útil para liberar estructuras jerárquicas.

El cálculo de altura también permitió observar que el orden de inserción afecta el equilibrio del árbol y, por tanto, puede influir en la eficiencia de las operaciones de búsqueda.

## 9. Verificación del MiniReto 3

- [x] Implementar recorrido inorden recursivo.
- [x] Implementar recorrido preorden recursivo.
- [x] Implementar recorrido postorden recursivo.
- [x] Registrar las secuencias esperadas.
- [x] Obtener las 20 estaciones ordenadas por código.
- [x] Exportar el árbol mediante preorden.
- [x] Reconstruir y comparar la forma del árbol.
- [x] Contar los nodos mediante postorden.
- [x] Implementar cálculo recursivo de altura.
- [x] Implementar conteo recursivo de hojas.
- [x] Comparar altura real y mínima teórica.
- [X] Ejecutar y verificar las pruebas en el entorno local.
- [X] Registrar commits independientes.
- [X] Publicar los cambios en GitHub.

# DÍA 1 — MINIRETO 4: CONSULTAS AVANZADAS Y ÁRBOL DEGENERADO

## 1. Objetivo

Ampliar el índice de estaciones de Ruta Paisa mediante consultas de mínimo, máximo y rango sobre el árbol binario de búsqueda. También analizar cómo el orden de inserción afecta el rendimiento del árbol.

## 2. Implementación de consultas

Se implementaron tres operaciones nuevas en la clase `ArbolBusqueda`:

### 2.1. Consulta de mínimo

El método `minimo()` encuentra la estación con el menor código siguiendo únicamente las referencias izquierdas del árbol.

**Resultado:** Niquía, código 10.

### 2.2. Consulta de máximo

El método `maximo()` encuentra la estación con el mayor código siguiendo únicamente las referencias derechas del árbol.

**Resultado:** La Estrella, código 90.

### 2.3. Consulta por rango

El método `rango(desde, hasta)` devuelve las estaciones cuyos códigos están dentro del intervalo solicitado.

Se implementó una estrategia de poda que evita visitar ramas que no pueden contener resultados.

**Consulta realizada:** `rango(10, 30)`.

**Resultado:**

| Código | Estación |
|---:|---|
| 10 | Niquía |
| 20 | Bello |
| 25 | Acevedo |
| 27 | Andalucía |
| 29 | Santo Domingo |
| 30 | Caribe |

Los resultados se obtienen en orden ascendente gracias al recorrido en inorden.

## 3. Reporte del índice

Se creó el archivo `src/indice.js`, encargado de construir el índice y presentar un reporte de consultas.

El reporte incluye:

- Búsquedas por código.
- Primera estación.
- Última estación.
- Estaciones de la zona norte.
- Listado completo ordenado.
- Altura y cantidad de hojas.
- Comparación del rendimiento de un árbol degenerado.

## 4. Análisis del orden de inserción

Se construyó un segundo árbol insertando las 20 estaciones en orden ascendente de código.

### 4.1. Representación del árbol degenerado

```text
10 Niquía
   \
   20 Bello
      \
      25 Acevedo
         \
         27 Andalucía
            \
            29 Santo Domingo
               \
               30 Caribe
                  \
                  35 Universidad
                     \
                     40 Hospital
                        \
                        45 Parque Berrío
                           \
                           50 San Antonio
                              \
                              52 Cisneros
                                 \
                                 54 Suramericana
                                    \
                                    56 Estadio
                                       \
                                       58 Floresta
                                          \
                                          59 San Javier
                                             \
                                             60 Exposiciones
                                                \
                                                65 Industriales
                                                   \
                                                   70 Poblado
                                                      \
                                                      80 Itagüí
                                                         \
                                                         90 La Estrella
```

### 4.2. ¿Por qué se degeneró el árbol?

Un árbol binario de búsqueda ubica los valores menores a la izquierda y los mayores a la derecha.

Al insertar los códigos en orden ascendente, cada nuevo código resulta mayor que el nodo anterior. Por esa razón, todos los nodos nuevos se agregan como hijos derechos.

El árbol pierde su distribución en dos ramas y se convierte en una estructura lineal parecida a una lista enlazada.

### 4.3. Complejidad

En un árbol equilibrado, la altura es aproximadamente logarítmica, por lo que las operaciones de búsqueda e inserción pueden realizarse en O(log n).

En un árbol degenerado, la altura puede alcanzar n - 1 aristas. En ese caso, una búsqueda puede necesitar recorrer todos los nodos, por lo que su complejidad es O(n).

Esto demuestra que el orden de inserción influye directamente en el rendimiento de un ABB que no implementa mecanismos de balanceo.

### 4.4. Resultados del árbol degenerado

| Característica | Resultado |
|---|---:|
| Estaciones insertadas | 20 |
| Altura en aristas | 19 |
| Niveles | 20 |
| Búsqueda de San Javier (59) | 15 comparaciones |
| Búsqueda de La Estrella (90) | 20 comparaciones |

La búsqueda de La Estrella requiere comparar los 20 nodos, porque es el último elemento de la cadena.

## 5. Comparación de estructuras

| Característica | Árbol original | Árbol degenerado |
|---|---:|---:|
| Cantidad de nodos | 20 | 20 |
| Altura en aristas | 6 | 19 |
| Niveles | 7 | 20 |
| Forma | Dos ramas | Cadena hacia la derecha |

El árbol original tiene una distribución más favorable para las consultas. El árbol degenerado evidencia el peor caso de un ABB sin balanceo automático.

## 6. Pruebas realizadas

| Prueba | Resultado esperado |
|---|---|
| `minimo()` | Niquía (10) |
| `maximo()` | La Estrella (90) |
| `rango(10, 30)` | Seis estaciones ordenadas |
| Listado completo | 20 estaciones en orden ascendente |
| Altura del árbol original | 6 aristas |
| Altura del árbol ascendente | 19 aristas |
| Niveles del árbol ascendente | 20 |
| Búsqueda de San Javier en árbol ascendente | 15 comparaciones |
| Búsqueda de La Estrella en árbol ascendente | 20 comparaciones |

## 7. Conclusiones

1. Las consultas de mínimo y máximo aprovechan las propiedades de orden del ABB y no necesitan recorrer todos sus nodos.
2. La consulta por rango utiliza poda para descartar ramas que no pueden contener estaciones dentro del intervalo.
3. El orden de inserción puede afectar considerablemente el rendimiento de un árbol binario de búsqueda.
4. Insertar datos ordenados en un ABB sin balanceo puede convertirlo en una estructura lineal.
5. Un árbol equilibrado ofrece una búsqueda de complejidad O(log n), mientras que uno degenerado puede requerir O(n).

## 8. Conexión con el siguiente reto

En el MiniReto 5 se comenzará a representar las conexiones entre estaciones mediante un grafo.

El árbol binario de búsqueda permite organizar y consultar estaciones por código, pero no representa naturalmente las conexiones entre diferentes líneas ni las múltiples rutas que pueden existir entre estaciones.

El siguiente paso será utilizar una estructura de grafo para modelar esas relaciones.

## 9. Control de versiones y entrega

- [x] Implementar consultas de mínimo, máximo y rango.
- [x] Crear el reporte `src/indice.js`.
- [x] Ejecutar y verificar el reporte.
- [x] Documentar el árbol degenerado.
- [x] Actualizar el README.
- [x] Crear el commit del MiniReto 4.
- [x] Publicar los cambios en GitHub.
- [x] Identificar la versión como `v0.1`.

# DÍA 2 — MINIRETO 5: REPRESENTACIÓN DE LA RED MEDIANTE GRAFOS

## 1. Objetivo

Representar la red de transporte Ruta Paisa como un grafo no dirigido utilizando una lista de adyacencia implementada con `Map` y `Set`.

El objetivo es modelar las conexiones directas entre estaciones de las líneas A, B, K y T, identificar estaciones de transbordo y analizar las propiedades básicas del grafo.

## 2. Conceptos fundamentales

### 2.1. Grafo

Un grafo es una estructura de datos compuesta por vértices y aristas.

- Vértices (V): representan las estaciones.
- Aristas (E): representan las conexiones entre estaciones.

En este proyecto se utiliza un grafo no dirigido porque las conexiones se registran en ambos sentidos.

### 2.2. Lista de adyacencia

Se utiliza un `Map` para asociar cada código de estación con un `Set` de estaciones vecinas.

Esta estructura permite almacenar las conexiones directas y evita duplicados.

### 2.3. Grado de un vértice

El grado de una estación corresponde a la cantidad de conexiones directas que tiene.

Las estaciones con grado mayor que 2 se consideran estaciones de transbordo para este ejercicio.

## 3. Implementación

Se creó el archivo `src/Grafo.js` con la clase `Grafo`.

Métodos implementados:

- `agregarEstacion(codigo)`: registra un vértice.
- `conectar(a, b)`: crea una conexión en ambos sentidos.
- `vecinos(codigo)`: devuelve los vecinos de una estación.
- `grado(codigo)`: calcula la cantidad de conexiones directas.
- `cantidadEstaciones()`: devuelve el total de vértices.
- `cantidadConexiones()`: calcula el total de aristas sin duplicarlas.

También se creó `src/red.js` para construir el grafo a partir de las cuatro líneas de transporte.

Los nombres de las estaciones se obtienen reutilizando el arreglo `estaciones` exportado por `ArbolBusqueda.js`, implementado en el Día 1.

## 4. Líneas de transporte

### Línea A

Niquía (10) → Bello (20) → Caribe (30) → Universidad (35) → Hospital (40) → Parque Berrío (45) → San Antonio (50) → Exposiciones (60) → Industriales (65) → Poblado (70) → Itagüí (80) → La Estrella (90).

### Línea B

San Antonio (50) → Cisneros (52) → Suramericana (54) → Estadio (56) → Floresta (58) → San Javier (59).

### Línea K

Caribe (30) → Acevedo (25) → Andalucía (27) → Santo Domingo (29).

### Línea T

Hospital (40) → Estadio (56) → Industriales (65).

Cada par de estaciones consecutivas produce una conexión no dirigida.

## 5. Dibujo de la red

```text
LÍNEA A

10 — 20 — 30 — 35 — 40 — 45 — 50 — 60 — 65 — 70 — 80 — 90
          |           |           |           |
          25          56          52          56
          |           |           |
          27          54          58
          |                       |
          29                      59

LÍNEA K

30 — 25 — 27 — 29

LÍNEA B

50 — 52 — 54 — 56 — 58 — 59

LÍNEA T

40 — 56 — 65
```

El dibujo representa las conexiones entre líneas y permite identificar las estaciones compartidas. La lista de adyacencia obtenida por el programa constituye la representación exacta de las relaciones del grafo.

## 6. Lista de adyacencia

| Código | Estación | Vecinos | Grado |
|---:|---|---|---:|
| 10 | Niquía | 20 | 1 |
| 20 | Bello | 10, 30 | 2 |
| 25 | Acevedo | 30, 27 | 2 |
| 27 | Andalucía | 25, 29 | 2 |
| 29 | Santo Domingo | 27 | 1 |
| 30 | Caribe | 20, 25, 35 | 3 |
| 35 | Universidad | 30, 40 | 2 |
| 40 | Hospital | 35, 45, 56 | 3 |
| 45 | Parque Berrío | 40, 50 | 2 |
| 50 | San Antonio | 45, 52, 60 | 3 |
| 52 | Cisneros | 50, 54 | 2 |
| 54 | Suramericana | 52, 56 | 2 |
| 56 | Estadio | 40, 54, 58 | 3 |
| 58 | Floresta | 56, 59 | 2 |
| 59 | San Javier | 58 | 1 |
| 60 | Exposiciones | 50, 65 | 2 |
| 65 | Industriales | 56, 60, 70 | 3 |
| 70 | Poblado | 65, 80 | 2 |
| 80 | Itagüí | 70, 90 | 2 |
| 90 | La Estrella | 80 | 1 |

**Nota:** el programa también registra los vecinos en orden ascendente por código para facilitar su lectura. El orden de la tabla puede diferir del orden de inserción original sin modificar las conexiones.

## 7. Estaciones de transbordo

Se consideran estaciones de transbordo aquellas cuyo grado es mayor que 2.

| Estación | Código | Grado |
|---|---:|---:|
| Caribe | 30 | 3 |
| Hospital | 40 | 3 |
| San Antonio | 50 | 3 |
| Estadio | 56 | 3 |
| Industriales | 65 | 3 |

Se identificaron cinco estaciones de transbordo.

Estas estaciones tienen conexiones adicionales porque participan en más de una línea de transporte.

## 8. Propiedades del grafo

### 8.1. Cantidad de vértices

La red contiene 20 estaciones únicas.

### 8.2. Cantidad de aristas

La red contiene 21 conexiones no dirigidas.

### 8.3. Relación entre vértices y aristas

En un grafo no dirigido, la suma de los grados de todos los vértices equivale al doble de la cantidad de aristas.

\[
\sum_{v \in V} grado(v) = 2E
\]

Para esta red:

\[
42 = 2(21)
\]

Por lo tanto:

\[
E = \frac{42}{2} = 21
\]

El resultado coincide con las conexiones registradas por el programa.

## 9. Comparación entre lista y matriz de adyacencia

### 9.1. Lista de adyacencia

Cada estación almacena únicamente sus vecinos.

Complejidad espacial:

\[
O(V + E)
\]

Consultar los vecinos de un vértice requiere recorrer únicamente sus conexiones:

\[
O(grado(v))
\]

### 9.2. Matriz de adyacencia

Representa las conexiones mediante una matriz cuadrada de V por V.

Para 20 estaciones se necesitan:

\[
20 \times 20 = 400
\]

posiciones.

Complejidad espacial:

\[
O(V^2)
\]

Consultar todos los posibles vecinos requiere revisar una fila completa:

\[
O(V)
\]

### 9.3. Justificación de la elección

Se eligió la lista de adyacencia porque la red tiene 20 estaciones y solamente 21 conexiones.

La lista almacena 42 referencias de vecinos, mientras que una matriz completa requiere 400 posiciones.

La lista es más conveniente para esta red porque permite consultar directamente las conexiones existentes sin almacenar todas las posibles parejas de estaciones.

## 10. Estaciones compartidas: árbol frente a grafo

En el Día 1 se detectó que una estación como San Antonio aparecía en más de una línea.

Al representarla mediante un árbol, era necesario crear apariciones independientes de la estación dentro de las diferentes ramas.

Esto no permitía expresar naturalmente que ambas líneas compartían una misma estación.

El grafo soluciona esta limitación porque cada estación se registra una sola vez como vértice. Sus conexiones se representan mediante aristas que pueden pertenecer a distintas líneas.

Por ejemplo, San Antonio (50) tiene tres vecinos:

- Parque Berrío (45).
- Cisneros (52).
- Exposiciones (60).

Así se representa su relación con las líneas A y B mediante un único vértice.

## 11. Pruebas realizadas

| Prueba | Resultado esperado |
|---|---|
| Cantidad de estaciones | 20 |
| Cantidad de conexiones | 21 |
| Conexión en ambos sentidos | Correcta |
| Prevención de vecinos duplicados | Correcta mediante Set |
| Grado de Caribe | 3 |
| Grado de Hospital | 3 |
| Grado de San Antonio | 3 |
| Grado de Estadio | 3 |
| Grado de Industriales | 3 |
| Cantidad de transbordos | 5 |
| Suma de grados | 42 |
| Suma de grados / 2 | 21 |

## 12. Conclusiones

1. Un grafo permite representar conexiones entre estaciones que comparten diferentes líneas.
2. La lista de adyacencia con `Map` y `Set` permite almacenar eficientemente las conexiones.
3. El grafo no dirigido representa cada conexión en ambos sentidos.
4. El grado permite identificar estaciones con múltiples conexiones.
5. La relación entre la suma de grados y el número de aristas permite comprobar la consistencia de la estructura.
6. La lista de adyacencia resulta adecuada para la red porque existen pocas conexiones en comparación con todas las posibles.

## 13. Conexión con el siguiente reto

En el MiniReto 6 se explorará el grafo mediante búsqueda en profundidad.

Esta exploración permitirá analizar qué sucede cuando se cierra una estación y cómo afecta la conectividad de la red.

## 14. Control de versiones y entrega

- [x] Conservar la demostración del árbol general.
- [x] Implementar la clase `Grafo`.
- [x] Construir la red de las líneas A, B, K y T.
- [x] Comprobar las 20 estaciones y 21 conexiones.
- [x] Identificar las cinco estaciones de transbordo.
- [x] Verificar la lista de adyacencia.
- [x] Documentar la comparación entre lista y matriz.
- [x] Crear los commits individuales.
- [x] Publicar los cambios en GitHub.

# DÍA 2 — MINIRETO 6: BÚSQUEDA EN PROFUNDIDAD Y ESTACIONES CRÍTICAS

## 1. Objetivo

Implementar la búsqueda en profundidad (DFS) para explorar la red de transporte Ruta Paisa, identificar estaciones alcanzables, detectar componentes conectados y analizar el efecto del cierre de estaciones.

Se desarrollaron dos implementaciones:

- DFS recursivo utilizando la pila de llamadas.
- DFS iterativo utilizando una pila explícita.

También se implementó el análisis de componentes conectados y la identificación de estaciones críticas o puntos de articulación.

## 2. Implementación del DFS

Se ampliaron los métodos de la clase `Grafo` en `src/Grafo.js`.

### 2.1. DFS recursivo

El método `dfs(inicio, cerradas)` utiliza un `Set` para registrar los vértices visitados.

El algoritmo:

1. Recibe una estación inicial y un conjunto de estaciones cerradas.
2. Comprueba que la estación inicial exista y no esté cerrada.
3. Marca la estación actual como visitada.
4. Explora recursivamente sus vecinos que no estén visitados ni cerrados.
5. Devuelve las estaciones alcanzables.

### 2.2. DFS iterativo

El método `dfsIterativo(inicio, cerradas)` realiza la misma exploración utilizando un arreglo como pila.

La operación `pop()` permite extraer el último elemento agregado.

Las estaciones se registran en el conjunto de visitados al ingresar a la pila, evitando procesarlas repetidamente.

### 2.3. Comparación de implementaciones

Las dos implementaciones encuentran las mismas estaciones alcanzables.

La diferencia está en la administración de la exploración:

- DFS recursivo: utiliza la pila de llamadas de JavaScript.
- DFS iterativo: administra explícitamente una pila mediante un arreglo.

## 3. Traza del DFS desde Santo Domingo

La exploración comienza en Santo Domingo (29), utilizando vecinos ordenados por código.

### 3.1. Primeras seis llamadas recursivas

| Paso | Estación visitada | Pila de llamadas |
|---:|---|---|
| 1 | Santo Domingo (29) | 29 |
| 2 | Andalucía (27) | 29 → 27 |
| 3 | Acevedo (25) | 29 → 27 → 25 |
| 4 | Caribe (30) | 29 → 27 → 25 → 30 |
| 5 | Bello (20) | 29 → 27 → 25 → 30 → 20 |
| 6 | Niquía (10) | 29 → 27 → 25 → 30 → 20 → 10 |

Cuando Niquía no encuentra vecinos nuevos, termina su llamada y el algoritmo regresa a Bello.

Posteriormente continúa explorando las demás conexiones disponibles.

### 3.2. Recorrido completo esperado

```text
29 → 27 → 25 → 30 → 20 → 10 → 35 → 40 → 45 → 50
→ 52 → 54 → 56 → 58 → 59 → 60 → 65 → 70 → 80 → 90
```

Se alcanzan las 20 estaciones de la red original.

## 4. Componentes conectados

Se implementó `componentes(cerradas)` para identificar grupos de estaciones que permanecen conectados entre sí.

El algoritmo recorre los vértices y, cuando encuentra uno que no está cerrado ni visitado, inicia un DFS.

Todas las estaciones alcanzadas por ese DFS pertenecen al mismo componente.

La red original tiene un único componente conectado:

| Estado | Componentes |
|---|---:|
| Red completa | 1 |
| Estaciones | 20 |
| Conexiones | 21 |

## 5. Simulación del cierre de Estadio

Se simuló el cierre de Estadio (56), agregando su código al conjunto de estaciones cerradas.

### 5.1. Resultado

La red queda dividida en dos componentes:

**Componente 1: 17 estaciones**

Niquía, Bello, Acevedo, Andalucía, Santo Domingo, Caribe, Universidad, Hospital, Parque Berrío, San Antonio, Cisneros, Suramericana, Exposiciones, Industriales, Poblado, Itagüí y La Estrella.

**Componente 2: 2 estaciones**

Floresta (58) y San Javier (59).

### 5.2. Conclusión del cierre

Floresta y San Javier quedan desconectadas del componente principal.

La razón es que Floresta solamente tiene una conexión con Estadio y San Javier solamente tiene una conexión con Floresta.

Al cerrar Estadio se elimina el único acceso de ese pequeño grupo al resto de la red.

El centro de control debe considerar buses de apoyo para atender las estaciones afectadas.

## 6. Identificación de estaciones críticas

Una estación crítica es un vértice cuya eliminación aumenta la cantidad de componentes conectados del grafo.

Como la red original tiene un componente, una estación es crítica si al cerrarla aparecen dos o más componentes.

Se analizaron individualmente las 20 estaciones.

### 6.1. Resultados

| Estación cerrada | Código | Componentes | Justificación |
|---|---:|---:|---|
| Bello | 20 | 2 | Niquía queda separada |
| Acevedo | 25 | 2 | Andalucía y Santo Domingo quedan separados |
| Andalucía | 27 | 2 | Santo Domingo queda separado |
| Caribe | 30 | 3 | Se separan Niquía-Bello, el ramal K y el resto de la red |
| Universidad | 35 | 2 | El sector Niquía-Bello-Caribe queda separado |
| Hospital | 40 | 2 | El sector que contiene Universidad y Caribe queda separado del resto |
| Estadio | 56 | 2 | Floresta y San Javier quedan separados |
| Floresta | 58 | 2 | San Javier queda separado |
| Industriales | 65 | 2 | Poblado, Itagüí y La Estrella quedan separados |
| Poblado | 70 | 2 | Itagüí y La Estrella quedan separados |
| Itagüí | 80 | 2 | La Estrella queda separada |

**Total: 11 estaciones críticas.**

### 6.2. Componentes que justifican cada cierre

- Bello (20): `{Niquía}` y las otras 18 estaciones.
- Acevedo (25): `{Andalucía, Santo Domingo}` y las otras 17 estaciones.
- Andalucía (27): `{Santo Domingo}` y las otras 18 estaciones.
- Caribe (30): `{Niquía, Bello}`, `{Acevedo, Andalucía, Santo Domingo}` y las otras 14 estaciones.
- Universidad (35): `{Niquía, Bello, Caribe, Acevedo, Andalucía, Santo Domingo}` y las otras 13 estaciones.
- Hospital (40): `{Niquía, Bello, Caribe, Acevedo, Andalucía, Santo Domingo, Universidad}` y las otras 12 estaciones.
- Estadio (56): `{Floresta, San Javier}` y las otras 17 estaciones.
- Floresta (58): `{San Javier}` y las otras 18 estaciones.
- Industriales (65): `{Poblado, Itagüí, La Estrella}` y las otras 16 estaciones.
- Poblado (70): `{Itagüí, La Estrella}` y las otras 17 estaciones.
- Itagüí (80): `{La Estrella}` y las otras 18 estaciones.

## 7. Diferencia entre grado y estación crítica

El grado indica la cantidad de conexiones directas de una estación.

Una estación crítica se determina por el efecto que produce su eliminación sobre la conectividad.

Por eso, una estación puede tener grado 2 y ser crítica.

Por ejemplo:

- Floresta tiene grado 2, pero al cerrarla San Javier queda desconectada.
- Bello tiene grado 2, pero al cerrarla Niquía queda desconectada.
- Caribe tiene grado 3 y al cerrarla aparecen tres componentes.

No todas las estaciones de transbordo son necesariamente críticas, ni todas las estaciones críticas tienen que ser estaciones de transbordo.

## 8. Complejidad algorítmica

Sea V el número de vértices y E el número de aristas.

### 8.1. DFS recursivo

Cada vértice se visita como máximo una vez y se revisan sus conexiones.

\[
O(V + E)
\]

### 8.2. DFS iterativo

También visita cada vértice como máximo una vez y revisa las aristas del grafo.

\[
O(V + E)
\]

### 8.3. Componentes conectados

Cada vértice y cada conexión se procesan de manera acotada durante una ejecución del método.

\[
O(V + E)
\]

### 8.4. Análisis de todas las estaciones críticas

La implementación prueba el cierre individual de cada estación y calcula los componentes después de cada cierre.

Por tanto, el costo de esta estrategia directa es:

\[
O(V(V + E))
\]

Esto es distinto de la complejidad de una sola ejecución de DFS.

Existe un algoritmo especializado llamado Tarjan que permite encontrar todos los puntos de articulación en:

\[
O(V + E)
\]

Para este MiniReto se utilizó el análisis mediante cierres individuales porque permite mostrar directamente los componentes que justifican cada estación crítica.

## 9. Conclusiones

1. DFS permite explorar las estaciones alcanzables desde un punto de partida.
2. Los conjuntos `Set` evitan visitar repetidamente las mismas estaciones.
3. La versión recursiva utiliza la pila de llamadas y la iterativa utiliza una pila explícita.
4. Los componentes conectados permiten identificar los grupos que permanecen comunicados después de un cierre.
5. El cierre de Estadio deja a Floresta y San Javier desconectadas del componente principal.
6. Se identificaron 11 estaciones críticas mediante el análisis individual de cierres.
7. DFS y el cálculo de componentes tienen complejidad O(V + E) por ejecución.

## 10. Conexión con el siguiente reto

En el MiniReto 7 se implementará una búsqueda en anchura (BFS).

A diferencia de DFS, que explora una rama en profundidad, BFS utiliza una cola para explorar primero las estaciones más cercanas.

Esta propiedad permitirá encontrar rutas con el menor número de paradas cuando todas las conexiones tengan el mismo costo.

## 11. Control de versiones y entrega

- [x] Implementar DFS recursivo.
- [x] Implementar DFS iterativo.
- [x] Implementar el cálculo de componentes conectados.
- [x] Verificar los recorridos desde Santo Domingo.
- [x] Simular el cierre de Estadio.
- [x] Identificar las 11 estaciones críticas.
- [x] Verificar la equivalencia entre DFS recursivo e iterativo.
- [x] Documentar la traza y la complejidad.
- [x] Crear los commits individuales.
- [x] Publicar los cambios en GitHub.

# DÍA 2 — MINIRETO 7: BÚSQUEDA EN ANCHURA Y RUTA MÁS CORTA

## 1. Objetivo

Implementar el algoritmo de búsqueda en anchura (BFS) para encontrar rutas con el menor número de conexiones entre dos estaciones de la red Ruta Paisa.

La funcionalidad responde a la necesidad principal del planificador: encontrar cómo llegar de una estación de origen a una estación de destino utilizando la menor cantidad de paradas posible.

## 2. Implementación de BFS

Se agregó el método `rutaMasCorta(origen, destino, cerradas)` a la clase `Grafo`.

El algoritmo utiliza tres estructuras:

- **Cola:** administra las estaciones pendientes de explorar en orden de llegada.
- **Set de visitados:** evita explorar una estación más de una vez.
- **Map de padres:** registra desde qué estación se descubrió cada estación.

La cola se implementó mediante un arreglo y un índice de lectura, evitando el uso de `shift()`.

### 2.1. Funcionamiento

1. Se valida que el origen y el destino existan.
2. Se verifica que ninguna de las dos estaciones esté cerrada.
3. Se agrega el origen a la cola y al conjunto de visitados.
4. Se extrae una estación de la cola.
5. Se recorren sus vecinos.
6. Se descartan las estaciones cerradas o visitadas.
7. Se registra el padre de cada nueva estación descubierta.
8. Cuando se encuentra el destino, se reconstruye la ruta utilizando el mapa de padres.
9. Si la cola se agota sin encontrar el destino, se devuelve `null`.

## 3. Reconstrucción del camino

El mapa de padres almacena las relaciones de descubrimiento.

Para la ruta Niquía → San Javier:

| Estación descubierta | Padre |
|---|---|
| Bello (20) | Niquía (10) |
| Caribe (30) | Bello (20) |
| Universidad (35) | Caribe (30) |
| Hospital (40) | Universidad (35) |
| Estadio (56) | Hospital (40) |
| Floresta (58) | Estadio (56) |
| San Javier (59) | Floresta (58) |

La reconstrucción comienza en San Javier y consulta sucesivamente sus padres hasta llegar a Niquía. Finalmente, se invierte el arreglo para obtener el recorrido en el orden correcto.

## 4. Traza de BFS desde Niquía

La siguiente tabla muestra la evolución de la cola durante la búsqueda de San Javier.

| Nivel | Estaciones procesadas | Cola después del nivel |
|---|---|---|
| 0 | Niquía (10) | Bello (20) |
| 1 | Bello (20) | Caribe (30) |
| 2 | Caribe (30) | Acevedo (25), Universidad (35) |
| 3 | Acevedo (25), Universidad (35) | Andalucía (27), Hospital (40) |
| 4 | Andalucía (27), Hospital (40) | Santo Domingo (29), Parque Berrío (45), Estadio (56) |
| 5 | Santo Domingo (29), Parque Berrío (45), Estadio (56) | San Antonio (50), Suramericana (54), Floresta (58) |
| 6 | San Antonio (50), Suramericana (54), Floresta (58) | Cisneros (52), Exposiciones (60), San Javier (59) |

En el nivel 6 se descubre San Javier desde Floresta. La búsqueda termina al encontrar el destino.

## 5. Rutas calculadas con la red completa

### 5.1. Niquía → San Javier

**Ruta:**

Niquía → Bello → Caribe → Universidad → Hospital → Estadio → Floresta → San Javier.

- Conexiones: 7.
- La ruta utiliza la línea T para conectar Hospital con Estadio.

### 5.2. Santo Domingo → Poblado

**Ruta:**

Santo Domingo → Andalucía → Acevedo → Caribe → Universidad → Hospital → Estadio → Industriales → Poblado.

- Conexiones: 8.
- La línea T permite conectar Hospital con Estadio y continuar hacia Industriales.

### 5.3. La Estrella → Floresta

**Ruta:**

La Estrella → Itagüí → Poblado → Industriales → Estadio → Floresta.

- Conexiones: 5.

## 6. Comparación entre DFS y BFS

DFS y BFS tienen objetivos de exploración diferentes.

- DFS profundiza por una rama antes de retroceder.
- BFS explora primero las estaciones que están a menor distancia del origen.

Con los vecinos explorados en orden ascendente, DFS puede descubrir el siguiente camino hacia San Javier:

Niquía → Bello → Caribe → Universidad → Hospital → Parque Berrío → San Antonio → Cisneros → Suramericana → Estadio → Floresta → San Javier.

Este camino tiene 11 conexiones.

BFS encuentra:

Niquía → Bello → Caribe → Universidad → Hospital → Estadio → Floresta → San Javier.

Este camino tiene 7 conexiones.

Por lo tanto, DFS encuentra un camino válido, pero no garantiza que sea el más corto. BFS sí garantiza el camino mínimo en un grafo sin pesos.

## 7. Simulación del cierre de Estadio

Se simula el cierre de Estadio mediante:

`new Set([56])`.

### 7.1. Santo Domingo → Poblado

La ruta sigue disponible, pero cambia:

Santo Domingo → Andalucía → Acevedo → Caribe → Universidad → Hospital → Parque Berrío → San Antonio → Exposiciones → Industriales → Poblado.

- Conexiones con la red completa: 8.
- Conexiones con Estadio cerrada: 10.

Al no poder utilizar la conexión de la línea T, BFS encuentra una alternativa por la línea A.

### 7.2. Niquía → San Javier

La ruta deja de estar disponible.

Estadio es el punto de conexión que permite alcanzar Floresta y San Javier desde el resto de la red. Al cerrarla, estas estaciones quedan separadas del componente principal.

El algoritmo devuelve `null` porque no encuentra un camino entre Niquía y San Javier.

## 8. Casos borde

| Caso | Resultado |
|---|---|
| Origen igual al destino | Devuelve una ruta con una sola estación |
| Estación inexistente | Devuelve `null` |
| Destino inalcanzable | Devuelve `null` |
| Origen cerrado | Devuelve `null` |
| Destino cerrado | Devuelve `null` |

Cuando el origen y el destino son iguales, el número de conexiones es cero, porque la ruta contiene una sola estación.

## 9. Análisis de complejidad

Para BFS:

- **Tiempo:** O(V + E), donde V es el número de estaciones y E es el número de conexiones.
- **Espacio auxiliar:** O(V), para la cola, el conjunto de visitados y el mapa de padres.

Cada estación se visita como máximo una vez y cada conexión se examina como parte del recorrido de sus extremos.

La reconstrucción del camino tiene un costo adicional O(V) en el peor caso.

## 10. Conclusiones

Se implementó BFS para encontrar rutas con el menor número de conexiones en la red Ruta Paisa.

La cola permite explorar las estaciones por niveles, mientras que el mapa de padres permite reconstruir el camino completo.

Las pruebas demuestran que la conexión de la línea T reduce el recorrido entre Niquía y San Javier, y que el cierre de Estadio obliga a buscar una ruta alternativa entre Santo Domingo y Poblado.

También se comprobó que el cierre de Estadio hace imposible llegar desde Niquía hasta San Javier.

BFS es adecuado para el requerimiento actual porque las conexiones se consideran de igual costo. Si en el futuro se incorporan tiempos o distancias diferentes, será necesario evaluar algoritmos de rutas con pesos, como Dijkstra.

## 11. Relación con el siguiente MiniReto

En el MiniReto 8 se integrarán el índice de estaciones y el grafo para construir el planificador de viajes, conectando las consultas de estaciones con el cálculo de rutas.

## 12. Checklist

- [x] Implementar BFS con una cola.
- [x] Utilizar un conjunto de visitados.
- [x] Registrar los padres de cada estación.
- [x] Reconstruir la ruta desde el destino hasta el origen.
- [x] Registrar la traza de BFS por niveles.
- [x] Calcular las tres rutas solicitadas.
- [x] Comparar BFS con DFS.
- [x] Simular el cierre de Estadio.
- [x] Manejar los casos borde.
- [x] Analizar la complejidad del algoritmo.

# DÍA 2 — MINIRETO 8: INTEGRACIÓN DEL PLANIFICADOR DE VIAJES

## 1. Objetivo

Integrar el árbol binario de búsqueda y el grafo de transporte para construir un planificador que reciba códigos de estaciones desde la terminal, valide su existencia, calcule una ruta mínima y presente la información de forma comprensible para los pasajeros.

El planificador se ejecuta mediante:

`node src/planificador.js <origen> <destino>`

También admite estaciones cerradas:

`node src/planificador.js <origen> <destino> --cerradas <codigo...>`

## 2. Integración de las estructuras

El planificador combina las siguientes funcionalidades:

1. El árbol binario de búsqueda valida los códigos de origen y destino.
2. El grafo representa las estaciones y sus conexiones.
3. Las aristas del grafo almacenan las líneas de transporte que utilizan cada conexión.
4. BFS calcula la ruta con el menor número de conexiones.
5. El mapa de padres permite reconstruir el recorrido.
6. El conjunto de estaciones cerradas impide utilizar estaciones fuera de servicio.
7. El planificador presenta nombres, códigos, líneas y transbordos.

## 3. Etiquetado de las conexiones

Se incorporó `lineasConexion`, un mapa que relaciona cada conexión con las líneas que la utilizan.

Cada conexión se identifica mediante una clave formada por sus códigos ordenados. Esto permite consultar una conexión sin importar el sentido del recorrido.

El método `conectar(origen, destino, linea)` registra la conexión y su línea.

El método `obtenerLineas(origen, destino)` consulta las líneas disponibles para una conexión.

Una conexión puede pertenecer a varias líneas, por lo que se utiliza un conjunto para evitar etiquetas duplicadas.

## 4. Detección de transbordos

Después de obtener la ruta con BFS, se identifica la línea correspondiente a cada tramo.

El planificador procura conservar la línea actual cuando una conexión pertenece a varias líneas. Cuando no es posible continuar en la misma línea, selecciona otra y registra un transbordo en la estación donde ocurre el cambio.

Ejemplo de recorrido:

- Hospital → Estadio: línea T.
- Estadio → Floresta: línea B.

El cambio de T a B representa un transbordo en Estadio.

## 5. Consultas desde la terminal

### 5.1. Niquía → San Javier

Comando:

`node src/planificador.js 10 59`

Resultado esperado:

- 7 conexiones.
- Recorrido por Bello, Caribe, Universidad, Hospital, Estadio y Floresta.
- Uso de las líneas A, T y B.

### 5.2. Santo Domingo → Poblado

Comando:

`node src/planificador.js 29 70`

Resultado esperado:

- 8 conexiones.
- Uso de las líneas K, A y T.

### 5.3. La Estrella → Floresta

Comando:

`node src/planificador.js 90 58`

Resultado esperado:

- 5 conexiones.
- Uso de las líneas A y B.

## 6. Manejo de estaciones cerradas

El parámetro `--cerradas` permite indicar estaciones que no pueden utilizarse.

Ejemplo:

`node src/planificador.js 29 70 --cerradas 56`

Al cerrar Estadio, el recorrido entre Santo Domingo y Poblado cambia y requiere 10 conexiones.

Con:

`node src/planificador.js 10 59 --cerradas 56`

el viaje se vuelve imposible porque Floresta y San Javier quedan separadas del componente principal.

También se permite cerrar varias estaciones:

`node src/planificador.js 10 59 --cerradas 56,40`

## 7. Tabla de estructuras de datos

| Estructura | Uso en el planificador | Operación principal | Complejidad |
|---|---|---|---|
| Árbol general | Representar jerárquicamente la red, sus líneas, estaciones y servicios | Agregar un hijo | O(1) |
| Árbol binario de búsqueda | Validar y consultar códigos de estaciones | Buscar una estación | O(log n) promedio; O(n) peor caso |
| Grafo | Representar estaciones y conexiones de transporte | Consultar vecinos | O(grado del vértice) |
| Cola | Administrar las estaciones pendientes durante BFS | Encolar y desencolar | O(1) por operación con índice de lectura |
| Pila | Administrar la exploración iterativa de DFS | Apilar y desapilar | O(1) |
| Set | Evitar visitas repetidas y registrar estaciones cerradas | Agregar o consultar un elemento | O(1) promedio |
| Map | Registrar padres en BFS y líneas asociadas a conexiones | Consultar o insertar una clave | O(1) promedio |

### 7.1. Análisis de las complejidades

**Árbol general:** agregar un hijo al arreglo de hijos de un nodo tiene costo amortizado O(1). Recorrer todo el árbol requiere O(n).

**Árbol binario de búsqueda:** una búsqueda visita los nodos de una rama. En un árbol equilibrado tiene costo O(log n); en el peor caso, si está degenerado, O(n).

**Grafo:** consultar los vecinos de una estación requiere recorrer su lista de adyacencia, cuyo tamaño es el grado del vértice. BFS completo tiene costo O(V + E).

**Cola:** se implementa mediante un arreglo y un índice de lectura. Insertar al final y avanzar el índice de lectura tienen costo O(1).

**Pila:** insertar y retirar elementos al final del arreglo tiene costo O(1).

**Set:** las operaciones de inserción y consulta tienen costo O(1) promedio, aunque pueden llegar a O(n) en escenarios extremos de colisiones según la implementación.

**Map:** las operaciones de consulta e inserción tienen costo O(1) promedio; el costo puede degradarse en escenarios extremos de colisiones.

## 8. Validaciones y casos borde

El planificador contempla:

- Código de origen inexistente.
- Código de destino inexistente.
- Origen y destino iguales.
- Estación de origen cerrada.
- Estación de destino cerrada.
- Destino inalcanzable.
- Códigos inválidos en la lista de cierres.
- Varias estaciones cerradas simultáneamente.

Los errores de validación se presentan mediante mensajes claros, sin intentar ejecutar BFS con códigos inexistentes.

## 9. Conclusiones

Se integraron el índice de estaciones y el grafo para construir una aplicación de consulta desde la terminal.

El árbol binario de búsqueda permite validar los códigos. El grafo almacena las conexiones y sus líneas. BFS encuentra el recorrido con menor número de conexiones y la información de las aristas permite presentar los transbordos.

El parámetro de cierres permite simular interrupciones y calcular alternativas cuando existen.

La solución responde al requerimiento principal de Ruta Paisa: encontrar una ruta con el menor número de paradas y presentarla de manera comprensible.

## 10. Checklist

- [x] Crear el planificador ejecutable desde la terminal.
- [x] Recibir origen y destino mediante `process.argv`.
- [x] Validar los códigos con el árbol binario de búsqueda.
- [x] Calcular rutas mediante BFS.
- [x] Mostrar nombres y códigos de estaciones.
- [x] Registrar las líneas en las conexiones del grafo.
- [x] Detectar cambios de línea y transbordos.
- [x] Admitir estaciones cerradas.
- [x] Informar cuando un viaje no es posible.
- [x] Documentar las estructuras y sus complejidades.
- [x] Ejecutar y verificar todas las pruebas.
- [x] Registrar los commits y publicar la versión v0.2.

 
# DÍA 3 — MINIRETO 9: PRIMERA ENTREVISTA TÉCNICA

## 1. Objetivo

Resolver un problema básico de detección de validaciones duplicadas en un sistema de transporte, utilizando el protocolo de entrevista técnica en voz alta y evaluando el desempeño mediante una rúbrica.

El problema consiste en identificar cobros repetidos cuando coinciden la tarjeta, la estación y el minuto de validación.

## 2. Comprensión del problema

Una validación se considera duplicada cuando tiene la misma combinación de:

- Tarjeta.
- Estación.
- Hora en formato `HH:MM`.

Se consideran duplicados únicamente los registros posteriores a la primera aparición de una misma combinación.

### Resultados esperados

- Total de validaciones analizadas: 8.
- Total de registros duplicados: 2.
- Duplicados: T-101 en estación 50 a las 07:02 y T-330 en estación 56 a las 07:05.
- Monto total a corregir: $6.000.

La tarjeta T-205 en estación 30 a las 07:02 y a las 07:09 no se considera duplicada porque las horas son diferentes.

## 3. Protocolo de resolución en voz alta

### 3.1. Reformulación

El problema consiste en recorrer las validaciones y detectar aquellas que repiten la misma tarjeta, estación y hora. Se deben devolver los registros repetidos y calcular el valor cobrado de más.

### 3.2. Restricciones y supuestos

- La hora se recibe en formato `HH:MM`.
- El valor de cada validación es numérico.
- Se devuelve cada aparición posterior a la primera.
- Una combinación de tarjeta, estación y hora identifica una validación.
- Cada registro duplicado representa un cobro que debe corregirse.

### 3.3. Casos borde considerados

- Lista vacía.
- Una sola validación.
- Misma tarjeta y estación con distinta hora.
- Misma tarjeta y hora con distinta estación.
- Tres apariciones de una misma combinación.
- Valores diferentes en registros duplicados.

## 4. Solución por fuerza bruta

La primera alternativa consiste en comparar cada registro con los anteriores para verificar si existe una combinación idéntica de tarjeta, estación y hora.

**Complejidad:**

- Tiempo: O(n²), porque se realizan comparaciones entre registros.
- Espacio auxiliar: O(1), sin contar el arreglo de resultados.

Esta solución es fácil de comprender, pero no es conveniente para grandes volúmenes de información.

## 5. Solución optimizada con Set

Se utiliza un `Set` para almacenar las claves compuestas que ya fueron procesadas.

La clave se construye con el formato:

`tarjeta|estacion|hora`

Ejemplo:

`T-101|50|07:02`

Para cada validación:

1. Se construye su clave compuesta.
2. Se consulta si la clave existe en el Set.
3. Si existe, el registro se agrega al arreglo de duplicados.
4. Si no existe, se registra la clave en el Set.

Se implementaron las funciones:

- `validacionesDuplicadas(validaciones)`: devuelve las apariciones duplicadas.
- `montoACorregir(validaciones)`: suma el valor de los registros duplicados.

### Complejidad de la solución optimizada

- Tiempo promedio: O(n).
- Espacio adicional: O(n).

La mejora se obtiene porque el Set permite consultar y agregar claves en tiempo promedio constante, evitando las comparaciones repetidas de la fuerza bruta.

## 6. Implementación

**Archivo:** `src/retos/duplicados.js`

Se implementó la detección mediante un Set, la construcción de claves compuestas y la suma de los valores duplicados.

También se incluyeron datos de ejemplo, pruebas de casos borde y exportación de las funciones para reutilizarlas desde otros archivos.

## 7. Resultados de las pruebas

| Prueba | Resultado esperado |
|---|---|
| Datos del enunciado | 2 duplicados |
| Monto a corregir | $6.000 |
| Lista vacía | 0 duplicados |
| Una validación | 0 duplicados |
| Misma tarjeta y estación, distinta hora | No duplicado |
| Misma tarjeta y hora, distinta estación | No duplicado |
| Tres apariciones de una clave | 2 duplicados |

## 8. Simulacro de entrevista

Se organizaron tres rondas para que cada integrante asumiera los roles de entrevistador, candidato y observador.

Cada ronda tuvo una duración de 20 minutos para resolver el ejercicio y 5 minutos para retroalimentación.

### 8.1. Autoevaluación como candidato

La siguiente valoración corresponde a mi autoevaluación del ejercicio. Se utiliza una escala de 1 a 5.

| Criterio | Calificación | Reflexión |
|---|---:|---|
| Comprensión | 4/5 | Comprendí que las tres propiedades deben coincidir para identificar un duplicado. |
| Diseño | 4/5 | Identifiqué la solución por fuerza bruta y optimicé el proceso con un Set. |
| Corrección | 5/5 | La solución detecta los dos registros duplicados y calcula $6.000. |
| Complejidad | 4/5 | Justifiqué el tiempo O(n) promedio y el espacio O(n). |
| Comunicación | 4/5 | Expliqué el recorrido y las decisiones de diseño de manera ordenada. |

**Fortaleza identificada:** selección adecuada de una estructura de datos para optimizar la detección de duplicados.

**Oportunidad de mejora:** practicar la explicación de las restricciones y de los casos borde antes de comenzar a escribir código.

### 8.2. Evaluación recibida como candidato

**Esta sección debe completarse con la retroalimentación real del observador.** No se deben inventar calificaciones ni comentarios.

| Criterio | Calificación recibida (1-5) | Comentario del observador |
|---|---:|---|
| Comprensión | Pendiente | Pendiente de retroalimentación |
| Diseño | Pendiente | Pendiente de retroalimentación |
| Corrección | Pendiente | Pendiente de retroalimentación |
| Complejidad | Pendiente | Pendiente de retroalimentación |
| Comunicación | Pendiente | Pendiente de retroalimentación |

**Fortaleza destacada por el observador:** Pendiente de completar.

**Oportunidad de mejora indicada por el observador:** Pendiente de completar.

### 8.3. Participación de los integrantes

| Ronda | Entrevistador | Candidato | Observador |
|---|---|---|---|
| 1 | Integrante A | Integrante B | Integrante C |
| 2 | Integrante B | Integrante C | Integrante A |
| 3 | Integrante C | Integrante A | Integrante B |

Cada integrante debe haber participado como candidato al menos una vez.

## 9. Conclusiones

El ejercicio permitió practicar la comunicación del razonamiento técnico antes y durante la implementación.

Se comprobó que la fuerza bruta resuelve el problema, pero presenta un costo temporal O(n²). La utilización de un Set y una clave compuesta permite mejorar el tiempo promedio a O(n), utilizando espacio adicional O(n).

La solución cumple con la detección de los dos registros duplicados del ejemplo y calcula correctamente un monto a corregir de $6.000.

## 10. Conexión con el siguiente reto

En el MiniReto 10 se realizará una segunda entrevista técnica, esta vez con un problema de nivel intermedio, aplicando el mismo protocolo de comprensión, diseño, implementación, análisis y comunicación.

 
# DÍA 3 — MINIRETO 10: SEGUNDA ENTREVISTA TÉCNICA

## 1. Objetivo

Resolver un problema de nivel intermedio mediante dos técnicas algorítmicas:

- Ventana deslizante para encontrar el periodo consecutivo de mayor demanda.
- Conteo de frecuencias con Map para identificar las estaciones más utilizadas.

El ejercicio también busca fortalecer la comunicación del razonamiento durante una entrevista técnica.

## 2. Comprensión del problema

El área de operaciones necesita conocer:

1. Los cinco minutos consecutivos con mayor número de validaciones.
2. Las tres estaciones más utilizadas a partir de un registro de 50.000 validaciones.

### Datos de demanda

Se recibieron 20 valores correspondientes al periodo entre las 6:00 y las 6:19.

### Resultado de la ventana deslizante

La ventana de mayor demanda comienza a las 6:14 y comprende:

| Minuto | Validaciones |
|---|---:|
| 6:14 | 290 |
| 6:15 | 320 |
| 6:16 | 350 |
| 6:17 | 360 |
| 6:18 | 310 |
| **Total** | **1.630** |

## 3. Primera solución: ventana deslizante

Se implementó la función:

`horaPico(porMinuto, k)`

Esta función calcula inicialmente la suma de los primeros `k` elementos. Luego desplaza la ventana restando el elemento que sale y sumando el elemento que entra.

No se recalculan todas las sumas desde cero.

### Complejidad

- Tiempo: O(n).
- Espacio auxiliar: O(1).

La solución procesa cada posición una sola vez y conserva únicamente variables para la suma actual, la suma máxima y el índice de inicio.

## 4. Segunda solución: conteo de frecuencias

Se implementó la función:

`estacionesMasUsadas(validaciones, k)`

Se utiliza un Map donde:

- La clave representa el código de una estación.
- El valor representa la cantidad de validaciones registradas en esa estación.

Después se convierten las entradas del Map en un arreglo, se ordenan de mayor a menor frecuencia y se devuelven las primeras `k` estaciones.

### Complejidad

Sea `n` el número de validaciones y `u` el número de estaciones diferentes:

- Conteo: O(n) promedio.
- Ordenamiento: O(u log u).
- Espacio: O(u).
- Complejidad total: O(n + u log u).

## 5. Alternativa de optimización: Min-Heap

Si únicamente se necesitan las tres estaciones más utilizadas, no es necesario ordenar todas las estaciones.

Una alternativa es mantener un Min-Heap de tamaño `k`:

1. Se insertan las primeras `k` estaciones.
2. Se compara cada frecuencia nueva con la menor frecuencia del heap.
3. Si es mayor, se reemplaza la menor.
4. Se ordenan únicamente los resultados finales.

Complejidad:

`O(n + u log k + k log k)`

Esta alternativa resulta conveniente cuando hay muchas estaciones diferentes y se necesita una cantidad pequeña de resultados.

## 6. Implementación

**Archivo:** `src/retos/demanda.js`

Se implementaron:

- `horaPico(porMinuto, k)`.
- `estacionesMasUsadas(validaciones, k)`.
- `generarValidaciones(cantidad)`.
- Un generador pseudoaleatorio reproducible con semilla fija.
- Un conjunto de 20 códigos de estaciones de Ruta Paisa.
- Pruebas para verificar los resultados y los casos borde.

Se generaron 50.000 registros de prueba distribuidos entre las estaciones de la red.

## 7. Resultados de las pruebas

| Prueba | Resultado esperado |
|---|---|
| Ventana de cinco minutos | Inicio 6:14 |
| Suma de la ventana | 1.630 |
| Top de estaciones | Tres resultados |
| Registros generados | 50.000 |
| Suma de todas las frecuencias | 50.000 |
| Ventana de tamaño 1 | Mayor valor individual |
| Ventana del arreglo completo | Suma de todos los elementos |
| Tamaño de ventana inválido | Error controlado |

## 8. Simulacro de segunda entrevista

Se realizaron tres rondas con rotación de los roles de entrevistador, candidato y observador.

Cada ronda tuvo 20 minutos de resolución y 5 minutos de retroalimentación.

### 8.1. Autoevaluación como candidato

Valoración propia en una escala de 1 a 5:

| Criterio | Calificación | Reflexión |
|---|---:|---|
| Comprensión | 4/5 | Reconocí las expresiones que sugieren ventana deslizante y conteo de frecuencias. |
| Diseño | 4/5 | Elegí estructuras adecuadas y expliqué por qué las utilicé. |
| Corrección | 5/5 | La ventana obtiene 1.630 validaciones y las funciones incluyen pruebas de casos borde. |
| Complejidad | 4/5 | Diferencié el costo del ordenamiento completo y la alternativa con Min-Heap. |
| Comunicación | 4/5 | Expliqué los pasos y las decisiones de implementación de manera ordenada. |

**Fortaleza identificada:** selección de técnicas apropiadas para cada problema y explicación de sus complejidades.

**Oportunidad de mejora:** profundizar en la explicación del funcionamiento de un Min-Heap y practicar su implementación.

### 8.2. Evaluación recibida como candidato

Completar con las calificaciones y comentarios reales del observador:

| Criterio | Calificación recibida (1-5) | Comentario |
|---|---:|---|
| Comprensión | Pendiente | Pendiente de retroalimentación |
| Diseño | Pendiente | Pendiente de retroalimentación |
| Corrección | Pendiente | Pendiente de retroalimentación |
| Complejidad | Pendiente | Pendiente de retroalimentación |
| Comunicación | Pendiente | Pendiente de retroalimentación |

**Fortaleza destacada por el observador:** Pendiente de completar.

**Oportunidad de mejora indicada por el observador:** Pendiente de completar.

### 8.3. Registro de pistas utilizadas

| Dato | Registro |
|---|---|
| Cantidad de pistas recibidas | Pendiente de registrar |
| Pista 1 | Pendiente |
| Pista 2 | Pendiente |
| Pista 3 | Pendiente |
| Pista 4 | Pendiente |

Registrar únicamente las pistas que realmente fueron utilizadas durante la entrevista.

### 8.4. Participación de los integrantes

| Ronda | Entrevistador | Candidato | Observador |
|---|---|---|---|
| 1 | Integrante A | Integrante B | Integrante C |
| 2 | Integrante B | Integrante C | Integrante A |
| 3 | Integrante C | Integrante A | Integrante B |

Cada integrante debe haber participado como candidato al menos una vez.

## 9. Conclusiones

El MiniReto permitió identificar dos patrones frecuentes en problemas de entrevistas técnicas.

La expresión «minutos consecutivos» orientó hacia la técnica de ventana deslizante, que permitió reducir el tiempo de ejecución a O(n).

La expresión «estaciones más utilizadas» indicó la necesidad de contar frecuencias mediante un Map y ordenar los resultados.

También se identificó una alternativa más eficiente para obtener únicamente los primeros resultados mediante un Min-Heap de tamaño limitado.

La comunicación de las decisiones y la justificación de las complejidades son parte fundamental de una solución técnica completa.

## 10. Conexión con el siguiente reto

En el MiniReto 11 se abordará un problema de la red de transporte que requiere modelar dependencias mediante un grafo dirigido.

# DÍA 4 — MINIRETO 11: DEPENDENCIAS CON GRAFOS DIRIGIDOS

## 1. Objetivo

Modelar las dependencias de las tareas de mantenimiento mediante un grafo dirigido, detectar ciclos utilizando DFS y obtener un orden válido de ejecución mediante ordenamiento topológico.

## 2. Modelado del problema

Cada tarea representa un vértice y cada dependencia representa una arista dirigida.

La dirección de las aristas es:

`Requisito → Tarea que depende de él`

### 2.1. Dependencias originales

- T1 no tiene requisitos.
- T2 requiere T1.
- T3 requiere T5.
- T4 requiere T2 y T3.
- T5 requiere T4.
- T6 requiere T4.

### 2.2. Representación del grafo original

```text
T1 → T2 → T4 → T5 → T3
          ↑         │
          └─────────┘

T4 → T6
```

El ciclo detectado es:

`T3 → T4 → T5 → T3`

Este ciclo impide establecer un orden válido de ejecución.

## 3. Implementación del grafo dirigido

**Archivo:** `src/GrafoDirigido.js`

Se implementó una clase independiente para representar dependencias en un solo sentido.

Estructuras utilizadas:

- Map para almacenar las tareas y sus dependientes.
- Set para evitar dependencias repetidas.
- Map de estados para controlar los recorridos DFS.
- Arreglo para reconstruir el camino y el ciclo.

Métodos implementados:

- `agregarTarea(tarea)`.
- `agregarDependencia(requisito, tarea)`.
- `vecinos(tarea)`.
- `tieneCiclo()`.
- `ordenDeEjecucion()`.
- `mostrarDependencias()`.

Se mantuvo separado el grafo dirigido del grafo no dirigido de rutas para no afectar las funcionalidades anteriores del planificador.

## 4. Detección de ciclos mediante DFS

Se utilizaron tres estados:

| Estado | Significado |
|---|---|
| 0 | Sin visitar |
| 1 | En proceso |
| 2 | Terminada |

Cuando DFS encuentra una tarea que está en estado 1, significa que ha regresado a una tarea que todavía está en el camino actual. Esto confirma la existencia de un ciclo.

El método `tieneCiclo()` devuelve un objeto con:

- `hayCiclo`: indica si existe un ciclo.
- `ciclo`: contiene la secuencia de tareas que lo forman.

### 4.1. Resultado del plan original

El programa detectó:

`T3 → T4 → T5 → T3`

Esto demuestra que el plan original tiene dependencias circulares.

## 5. Corrección del plan

Se identificó que la tarea T5, instalación de sensores, dependía de T4, prueba de señalización.

Esta dependencia generaba el ciclo porque T4 necesitaba que T3 terminara y T3 necesitaba que T5 terminara.

Se propuso cambiar el requisito de T5:

- Antes: T5 requiere T4.
- Después: T5 requiere T2.

La propuesta permite instalar los sensores después del cambio de rieles y antes de actualizar el software.

### 5.1. Dependencias corregidas

| Tarea | Requisitos |
|---|---|
| T1 | Ninguno |
| T2 | T1 |
| T5 | T2 |
| T3 | T5 |
| T4 | T2, T3 |
| T6 | T4 |

### 5.2. Representación del grafo corregido

```text
T1 → T2 → T5 → T3 → T4 → T6
       └────────────→ T4
```

El plan corregido no contiene ciclos.

## 6. Ordenamiento topológico

Se implementó `ordenDeEjecucion()` utilizando el orden de finalización de DFS.

Primero se comprueba que el grafo no tenga ciclos. Después se realiza el recorrido y se invierte el orden de finalización para obtener una secuencia válida.

### 6.1. Orden obtenido

1. T1 — Cerrar el tramo Caribe–Universidad.
2. T2 — Cambiar rieles del tramo.
3. T5 — Instalar sensores nuevos.
4. T3 — Actualizar el software de señalización.
5. T4 — Probar la señalización.
6. T6 — Reabrir el tramo.

El orden respeta todas las dependencias.

## 7. Integración con el planificador

**Archivos:**

- `src/GrafoDirigido.js`
- `src/mantenimiento.js`
- `src/planificador.js`

Se agregó el modo de ejecución:

`node src/planificador.js --mantenimiento`

Este comando analiza el plan original, muestra el ciclo encontrado, presenta la propuesta corregida y obtiene el orden de ejecución.

Se conservó el funcionamiento anterior del planificador de rutas, incluyendo BFS, validación de estaciones y cierres.

## 8. Pruebas

| Prueba | Resultado esperado |
|---|---|
| Ejecutar el plan original | Detectar ciclo |
| Identificar ciclo | T3 → T4 → T5 → T3 |
| Ejecutar plan corregido | Sin ciclos |
| Obtener orden topológico | Las seis tareas aparecen una vez |
| Verificar dependencias | Todas se respetan |
| Ejecutar modo mantenimiento | Diagnóstico completo |
| Ejecutar planificador de rutas | Funcionalidad anterior conservada |
| Ejecutar rutas con cierres | Funcionalidad anterior conservada |

## 9. Complejidad algorítmica

Sea V el número de tareas y E el número de dependencias.

| Operación | Complejidad |
|---|---|
| Construcción del grafo | O(V + E) |
| Detección de ciclos | O(V + E) |
| Ordenamiento topológico | O(V + E) |
| Verificación del orden | O(V + E) |

La complejidad temporal de los recorridos principales es O(V + E).

El espacio utilizado es O(V + E), considerando el grafo, los estados de DFS, el camino y el resultado.

## 10. Conclusiones

El ejercicio permitió comprender cómo los grafos dirigidos representan relaciones de precedencia y cómo una dependencia circular puede impedir la ejecución de un proyecto.

La detección de ciclos mediante DFS permite identificar el problema y mostrar las tareas involucradas.

El ordenamiento topológico permite generar una secuencia válida siempre que el grafo no contenga ciclos.

También se reforzó la importancia de separar las estructuras de datos según su propósito: el grafo no dirigido representa conexiones de transporte, mientras que el grafo dirigido representa dependencias entre tareas.

## 11. Conexión con el siguiente reto

En el MiniReto 12 se integrarán las funcionalidades desarrolladas durante el proyecto en la versión final del planificador Ruta Paisa y se preparará la sustentación técnica de las decisiones tomadas.

# MiniReto 12 — Integración y cierre de Ruta Paisa v1.0

## 1. Objetivo

Integrar los conocimientos y las estructuras de datos desarrolladas durante los once MiniRetos anteriores en una aplicación funcional de planificación de rutas para el emprendimiento Ruta Paisa.

El objetivo fue organizar el código por responsabilidades, implementar una interfaz de ejecución mediante consola, integrar las funcionalidades principales y verificar su funcionamiento mediante pruebas automatizadas.

## 2. Organización del proyecto

Se reorganizó el código en tres áreas principales:

### 2.1. Estructuras

Carpeta: `src/estructuras/`

Contiene las implementaciones de las estructuras de datos:

- Árbol binario de búsqueda.
- Nodos del árbol.
- Grafo no dirigido.
- Grafo dirigido.
- Cola.

### 2.2. Dominio

Carpeta: `src/dominio/`

Contiene la lógica principal de la aplicación:

- Construcción del índice de estaciones.
- Construcción de la red de transporte.
- Gestión de rutas y transbordos.
- Análisis de estaciones críticas.
- Validación de planes de mantenimiento.

### 2.3. Retos

Carpeta: `src/retos/`

Conserva las soluciones y ejercicios desarrollados durante los MiniRetos.

## 3. Funcionalidades integradas

### 3.1. Consulta de rutas

Se integró BFS para encontrar recorridos entre estaciones, identificando las conexiones y los cambios de línea necesarios.

También se incorporó la posibilidad de excluir estaciones cerradas durante la búsqueda.

### 3.2. Listado de estaciones

Se utilizó el recorrido inorden del árbol binario de búsqueda para presentar las estaciones organizadas por código.

### 3.3. Consulta por rango

Se integró la búsqueda por rango del árbol binario, permitiendo consultar las estaciones comprendidas entre dos códigos.

### 3.4. Análisis de estaciones críticas

Se utilizó el análisis de componentes conexos para identificar estaciones cuya eliminación incrementa la cantidad de componentes de la red.

El sistema identificó 11 estaciones críticas, entre ellas Caribe, código 30.

### 3.5. Validación del mantenimiento

Se integró el grafo dirigido para representar las dependencias entre tareas.

El sistema detecta ciclos en el plan original y valida un orden topológico para el plan corregido:

`T1 → T2 → T5 → T3 → T4 → T6`

## 4. Pruebas automatizadas

Se creó el archivo `pruebas/todo.js` para verificar el comportamiento de las cinco funcionalidades principales.

Las pruebas incluyen casos normales y casos límite.

### 4.1. Resultados

| Funcionalidad | Pruebas | Resultado |
|---|---:|---|
| Consulta de rutas, transbordos y cierres | 4 | Aprobadas |
| Listado de estaciones | 2 | Aprobadas |
| Consulta por rango | 3 | Aprobadas |
| Estaciones críticas | 3 | Aprobadas |
| Mantenimiento | 4 | Aprobadas |
| **Total** | **16** | **16 aprobadas** |

### 4.2. Ejecución

Comando utilizado:

```powershell
node pruebas/todo.js
```

Resultado final:

- Pruebas aprobadas: 16.
- Pruebas fallidas: 0.
- Total ejecutadas: 16.
- Resultado general: OK.

## 5. Conceptos y aprendizajes

Durante este MiniReto se reforzaron los siguientes conceptos:

- Modularización y separación de responsabilidades.
- Integración de estructuras de datos.
- Búsqueda en anchura para encontrar rutas.
- Recorridos de árboles binarios de búsqueda.
- Análisis de conectividad en grafos.
- Detección de ciclos y ordenamiento topológico.
- Pruebas automatizadas e identificación de errores.
- Documentación técnica mediante Markdown.

También se comprobó la importancia de diferenciar los errores de implementación de los errores presentes en las propias pruebas.

## 6. Resumen de los doce MiniRetos

### MiniReto 1 — Estaciones y recursión

Introducción a la organización de estaciones y a los conceptos fundamentales de árboles y recursividad.

### MiniReto 2 — Árbol binario de búsqueda

Implementación del árbol binario de búsqueda y operaciones de inserción y búsqueda.

### MiniReto 3 — Recorridos y altura

Desarrollo de recorridos del árbol y análisis de su altura y estructura.

### MiniReto 4 — Consultas en el árbol

Implementación de operaciones para encontrar valores mínimos, máximos y consultar rangos.

### MiniReto 5 — Representación de la red

Introducción a los grafos y a las listas de adyacencia para representar conexiones entre estaciones.

### MiniReto 6 — DFS y conectividad

Aplicación de búsqueda en profundidad, análisis de cierres y exploración de estaciones críticas.

### MiniReto 7 — Rutas mínimas

Implementación de BFS para encontrar recorridos con el menor número de conexiones.

### MiniReto 8 — Integración de estructuras

Integración del árbol y el grafo para construir una solución de consulta y planificación.

### MiniReto 9 — Detección de duplicados

Utilización de conjuntos (`Set`) para identificar y gestionar elementos repetidos.

### MiniReto 10 — Análisis de demanda

Aplicación de ventanas deslizantes y estructuras `Map` para analizar frecuencias y comportamientos de demanda.

### MiniReto 11 — Dependencias y mantenimiento

Implementación de grafos dirigidos, detección de ciclos y ordenamiento topológico para organizar tareas dependientes.

### MiniReto 12 — Integración y versión 1.0

Consolidación de las funcionalidades, reorganización de archivos, creación de pruebas automatizadas y documentación final del producto.

## 7. Reflexión final

La estrategia más útil durante el desarrollo fue dividir los problemas grandes en funcionalidades pequeñas y resolver cada uno utilizando la estructura de datos más apropiada.

El uso de árboles permitió organizar y consultar estaciones; los grafos facilitaron representar las conexiones y dependencias; BFS y DFS permitieron analizar recorridos y conectividad; y las pruebas automatizadas ayudaron a comprobar que la integración funcionara correctamente.

Otro aprendizaje importante fue validar los resultados antes de continuar con nuevas funcionalidades. Esto permitió detectar inconsistencias, corregir comprobaciones y evitar modificar código que ya funcionaba correctamente.

La integración de los doce MiniRetos permitió pasar de ejercicios individuales de estructuras de datos y algoritmos a una aplicación organizada y funcional.

## 8. Estado de cierre

### Completado

- [x] Organización de carpetas y módulos.
- [x] Integración de las cinco funcionalidades.
- [x] Entrada principal por consola.
- [x] Pruebas automatizadas.
- [x] 16 pruebas aprobadas y 0 fallidas.
- [x] README descriptivo.
- [x] Documentación de decisiones técnicas y complejidades.

### Pendiente de realizar

- [x] Preparar y realizar la sustentación de cinco minutos.
- [x] Presentar el proyecto ante el grupo o trío.
- [x] Registrar la evaluación real mediante la rúbrica.
- [x] Realizar los commits finales.
- [x] Crear la etiqueta de versión `v1.0`.
- [x] Publicar los cambios en el repositorio remoto.


