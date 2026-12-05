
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

    // Inserta una estación respetando las reglas del ABB.
    insertar(codigo, estacion) {
        if (!Number.isInteger(codigo)) {
            throw new Error("El código debe ser un número entero.");
        }

        const nuevoNodo = new NodoBinario(codigo, estacion);

        if (this.raiz === null) {
            this.raiz = nuevoNodo;
            return true;
        }

        let actual = this.raiz;

        while (actual !== null) {
            if (codigo === actual.codigo) {
                console.log(`Inserción rechazada: el código ${codigo} ya existe.`);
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

        return false;
    }

    // Busca una estación y cuenta los nodos comparados.
    buscar(codigo) {
        let actual = this.raiz;
        let comparaciones = 0;

        while (actual !== null) {
            comparaciones++;

            if (codigo === actual.codigo) {
                this.ultimaBusquedaComparaciones = comparaciones;

                return {
                    codigo: actual.codigo,
                    estacion: actual.estacion,
                    comparaciones
                };
            }

            actual = codigo < actual.codigo
                ? actual.izquierdo
                : actual.derecho;
        }

        this.ultimaBusquedaComparaciones = comparaciones;
        return null;
    }

    // Recorre el subárbol izquierdo, la raíz y el derecho.
    inorden(callback) {
        const recorrer = (nodo) => {
            if (nodo === null) return;

            recorrer(nodo.izquierdo);
            callback(nodo);
            recorrer(nodo.derecho);
        };

        recorrer(this.raiz);
    }

    // Visita primero la raíz, luego el subárbol izquierdo y el derecho.
    preorden(callback) {
        const recorrer = (nodo) => {
            if (nodo === null) return;

            callback(nodo);
            recorrer(nodo.izquierdo);
            recorrer(nodo.derecho);
        };

        recorrer(this.raiz);
    }

    // Visita los hijos antes que la raíz.
    postorden(callback) {
        const recorrer = (nodo) => {
            if (nodo === null) return;

            recorrer(nodo.izquierdo);
            recorrer(nodo.derecho);
            callback(nodo);
        };

        recorrer(this.raiz);
    }

    // Calcula la altura del árbol en aristas.
    altura() {
        const calcular = (nodo) => {
            if (nodo === null) return -1;

            return 1 + Math.max(
                calcular(nodo.izquierdo),
                calcular(nodo.derecho)
            );
        };

        return calcular(this.raiz);
    }

    // Cuenta los nodos que no tienen hijos.
    contarHojas() {
        const contar = (nodo) => {
            if (nodo === null) return 0;

            if (nodo.izquierdo === null && nodo.derecho === null) {
                return 1;
            }

            return contar(nodo.izquierdo) + contar(nodo.derecho);
        };

        return contar(this.raiz);
    }

    // Encuentra el nodo con el menor código.
    // Solo necesita seguir las referencias izquierdas.
    minimo() {
        if (this.raiz === null) return null;

        let actual = this.raiz;

        while (actual.izquierdo !== null) {
            actual = actual.izquierdo;
        }

        return actual;
    }

    // Encuentra el nodo con el mayor código.
    // Solo necesita seguir las referencias derechas.
    maximo() {
        if (this.raiz === null) return null;

        let actual = this.raiz;

        while (actual.derecho !== null) {
            actual = actual.derecho;
        }

        return actual;
    }

    // Devuelve las estaciones dentro del intervalo, en orden.
    // La poda evita recorrer ramas que no pueden contener resultados.
    rango(desde, hasta) {
        if (!Number.isInteger(desde) || !Number.isInteger(hasta)) {
            throw new Error("Los límites del rango deben ser enteros.");
        }

        const resultados = [];

        if (desde > hasta) return resultados;

        const recorrer = (nodo) => {
            if (nodo === null) return;

            // Solo explora la izquierda si podría haber códigos suficientes.
            if (nodo.codigo > desde) {
                recorrer(nodo.izquierdo);
            }

            if (nodo.codigo >= desde && nodo.codigo <= hasta) {
                resultados.push(nodo);
            }

            // Solo explora la derecha si podría haber códigos suficientes.
            if (nodo.codigo < hasta) {
                recorrer(nodo.derecho);
            }
        };

        recorrer(this.raiz);
        return resultados;
    }
}

// Estaciones del índice Ruta Paisa.
const estaciones = [
    { codigo: 50, estacion: "San Antonio" },
    { codigo: 30, estacion: "Caribe" },
    { codigo: 70, estacion: "Poblado" },
    { codigo: 20, estacion: "Bello" },
    { codigo: 40, estacion: "Hospital" },
    { codigo: 60, estacion: "Exposiciones" },
    { codigo: 80, estacion: "Itagüí" },
    { codigo: 10, estacion: "Niquía" },
    { codigo: 25, estacion: "Acevedo" },
    { codigo: 35, estacion: "Universidad" },
    { codigo: 45, estacion: "Parque Berrío" },
    { codigo: 52, estacion: "Cisneros" },
    { codigo: 56, estacion: "Estadio" },
    { codigo: 65, estacion: "Industriales" },
    { codigo: 90, estacion: "La Estrella" },
    { codigo: 27, estacion: "Andalucía" },
    { codigo: 29, estacion: "Santo Domingo" },
    { codigo: 54, estacion: "Suramericana" },
    { codigo: 58, estacion: "Floresta" },
    { codigo: 59, estacion: "San Javier" }
];

// Representa recursivamente la estructura del árbol.
function representarForma(nodo) {
    if (nodo === null) return null;

    return {
        codigo: nodo.codigo,
        izquierdo: representarForma(nodo.izquierdo),
        derecho: representarForma(nodo.derecho)
    };
}

module.exports = {
    NodoBinario,
    ArbolBusqueda,
    estaciones,
    representarForma
};
