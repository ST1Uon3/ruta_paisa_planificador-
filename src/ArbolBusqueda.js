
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

    // Inserta una estación respetando la propiedad del ABB.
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
                // No se permiten códigos duplicados.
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

    // Busca una estación y cuenta cada nodo visitado.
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

        // La clave no existe en el árbol.
        return null;
    }
}

// Registro de las estaciones en el orden indicado.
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

// Ejecuta las búsquedas solicitadas.
function probarBusqueda(codigo, nombreEsperado) {
    const resultado = arbol.buscar(codigo);

    if (resultado !== null) {
        console.log(
            `${codigo} - ${resultado.estacion}: ` +
            `${resultado.comparaciones} comparaciones`
        );
    } else {
        console.log(
            `${codigo} - ${nombreEsperado}: no encontrada. ` +
            `${arbol.ultimaBusquedaComparaciones} comparaciones`
        );
    }
}

console.log("===== ÍNDICE DE ESTACIONES RUTA PAISA =====");

probarBusqueda(50, "San Antonio");
probarBusqueda(59, "San Javier");
probarBusqueda(10, "Niquía");
probarBusqueda(35, "Universidad");
probarBusqueda(33, "Código inexistente");

// Comprueba el comportamiento ante un código repetido.
console.log("\n===== PRUEBA DE CÓDIGO REPETIDO =====");

const insercionDuplicada = arbol.insertar(50, "Estación duplicada");

console.log(
    insercionDuplicada
        ? "Código insertado."
        : "Inserción rechazada: el código 50 ya existe."
);

console.log("\n===== VERIFICACIÓN FINAL =====");
console.log(`Raíz del árbol: ${arbol.raiz.estacion}`);
console.log(`Código de la raíz: ${arbol.raiz.codigo}`);
console.log(`Total de estaciones registradas: ${estaciones.length}`);

module.exports = {
    NodoBinario,
    ArbolBusqueda,
    estaciones
};
