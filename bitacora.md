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