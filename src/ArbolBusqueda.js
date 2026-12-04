
class NodoBinario {
    constructor(codigo, estacion) {
        this.codigo = codigo;
        this.estacion = estacion;
        this.izquierdo = null;
        this.derecho = null;
    }
}

class ArbolBusqueda {
    constructor() {
        this.raiz = null;
        this.ultimaBusquedaComparaciones = 0;
    }

    insertar(codigo, estacion) {
        if (!Number.isInteger(codigo)) {
            throw new TypeError("El código debe ser un número entero.");
        }

        const nuevoNodo = new NodoBinario(codigo, estacion);

        if (this.raiz === null) {
            this.raiz = nuevoNodo;
            return true;
        }

        let actual = this.raiz;

        while (actual !== null) {
            if (codigo === actual.codigo) {
                return false;
            }

            if (codigo < actual.codigo) {
                if (actual.izquierdo === null) {
                    actual.izquierdo = nuevoNodo;
                    return true;
                }

                actual = actual.izquierdo;
            } else {
                if (actual.derecho === null) {
                    actual.derecho = nuevoNodo;
                    return true;
                }

                actual = actual.derecho;
            }
        }
    }

    buscar(codigo) {
        this.ultimaBusquedaComparaciones = 0;

        let actual = this.raiz;

        while (actual !== null) {
            this.ultimaBusquedaComparaciones++;

            if (codigo === actual.codigo) {
                return {
                    codigo: actual.codigo,
                    estacion: actual.estacion,
                    comparaciones: this.ultimaBusquedaComparaciones
                };
            }

            if (codigo < actual.codigo) {
                actual = actual.izquierdo;
            } else {
                actual = actual.derecho;
            }
        }

        return null;
    }

    // Recorrido: izquierda, raíz, derecha.
    inorden(callback) {
        function recorrer(nodo) {
            if (nodo === null) return;

            recorrer(nodo.izquierdo);
            callback(nodo);
            recorrer(nodo.derecho);
        }

        recorrer(this.raiz);
    }

    // Recorrido: raíz, izquierda, derecha.
    preorden(callback) {
        function recorrer(nodo) {
            if (nodo === null) return;

            callback(nodo);
            recorrer(nodo.izquierdo);
            recorrer(nodo.derecho);
        }

        recorrer(this.raiz);
    }

    // Recorrido: izquierda, derecha, raíz.
    postorden(callback) {
        function recorrer(nodo) {
            if (nodo === null) return;

            recorrer(nodo.izquierdo);
            recorrer(nodo.derecho);
            callback(nodo);
        }

        recorrer(this.raiz);
    }

    // Calcula la altura en aristas. Una hoja tiene altura 0.
    altura() {
        function calcular(nodo) {
            if (nodo === null) return -1;

            const alturaIzquierda = calcular(nodo.izquierdo);
            const alturaDerecha = calcular(nodo.derecho);

            return 1 + Math.max(alturaIzquierda, alturaDerecha);
        }

        return calcular(this.raiz);
    }

    // Cuenta los nodos que no tienen hijos.
    contarHojas() {
        function contar(nodo) {
            if (nodo === null) return 0;

            if (nodo.izquierdo === null && nodo.derecho === null) {
                return 1;
            }

            return contar(nodo.izquierdo) + contar(nodo.derecho);
        }

        return contar(this.raiz);
    }
}

// Las 20 estaciones en el orden original de inserción.
const estaciones = [
    [50, "San Antonio"],
    [30, "Caribe"],
    [70, "Poblado"],
    [20, "Bello"],
    [40, "Hospital"],
    [60, "Exposiciones"],
    [80, "Itagüí"],
    [10, "Niquía"],
    [25, "Acevedo"],
    [35, "Universidad"],
    [45, "Parque Berrío"],
    [52, "Cisneros"],
    [56, "Estadio"],
    [65, "Industriales"],
    [90, "La Estrella"],
    [27, "Andalucía"],
    [29, "Santo Domingo"],
    [54, "Suramericana"],
    [58, "Floresta"],
    [59, "San Javier"]
];

const arbol = new ArbolBusqueda();

estaciones.forEach(([codigo, nombre]) => {
    arbol.insertar(codigo, nombre);
});

// Recopila los códigos obtenidos en cada recorrido.
function obtenerSecuencia(arbol, tipo) {
    const secuencia = [];

    arbol[tipo](nodo => {
        secuencia.push(nodo.codigo);
    });

    return secuencia;
}

// Representación estructural para comparar dos árboles.
function representarForma(nodo) {
    if (nodo === null) return null;

    return {
        codigo: nodo.codigo,
        izquierdo: representarForma(nodo.izquierdo),
        derecho: representarForma(nodo.derecho)
    };
}

// Prueba los tres recorridos.
console.log("===== RECORRIDOS DEL ÁRBOL =====");

const secuenciaInorden = obtenerSecuencia(arbol, "inorden");
const secuenciaPreorden = obtenerSecuencia(arbol, "preorden");
const secuenciaPostorden = obtenerSecuencia(arbol, "postorden");

console.log("Inorden:", secuenciaInorden.join(", "));
console.log("Preorden:", secuenciaPreorden.join(", "));
console.log("Postorden:", secuenciaPostorden.join(", "));

// Comprueba que inorden está ordenado.
const ordenado = secuenciaInorden.every((codigo, indice, arreglo) => {
    return indice === 0 || arreglo[indice - 1] < codigo;
});

console.log("\n===== LISTADO ORDENADO =====");
console.log(`¿Está ordenado de menor a mayor?: ${ordenado}`);

// Reconstruye el árbol insertando los códigos en orden preorden.
const arbolReconstruido = new ArbolBusqueda();

arbol.preorden(nodo => {
    arbolReconstruido.insertar(nodo.codigo, nodo.estacion);
});

// Compara la estructura de ambos árboles.
const mismaForma =
    JSON.stringify(representarForma(arbol.raiz)) ===
    JSON.stringify(representarForma(arbolReconstruido.raiz));

console.log("\n===== RECONSTRUCCIÓN DEL ÍNDICE =====");
console.log("¿El árbol reconstruido tiene la misma forma?:", mismaForma);

// Utiliza postorden para contar todos los nodos.
let totalNodos = 0;

arbol.postorden(() => {
    totalNodos++;
});

console.log("\n===== POSTORDEN Y CONTEO =====");
console.log(`Nodos procesados en postorden: ${totalNodos}`);

// Altura y hojas.
const alturaReal = arbol.altura();
const cantidadHojas = arbol.contarHojas();
const alturaMinima = Math.ceil(Math.log2(estaciones.length + 1)) - 1;

console.log("\n===== ALTURA Y HOJAS =====");
console.log(`Altura real en aristas: ${alturaReal}`);
console.log(`Altura mínima posible para 20 nodos: ${alturaMinima}`);
console.log(`Cantidad de hojas: ${cantidadHojas}`);

module.exports = {
    NodoBinario,
    ArbolBusqueda,
    estaciones,
    representarForma
};
