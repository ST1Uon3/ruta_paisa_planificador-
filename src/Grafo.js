
class Grafo {
    constructor() {
        // Cada código de estación apunta a un conjunto de vecinos.
        this.listaAdyacencia = new Map();
    }

    // Registra una estación si todavía no existe.
    agregarEstacion(codigo) {
        if (!Number.isInteger(codigo)) {
            throw new Error("El código de estación debe ser un entero.");
        }

        if (!this.listaAdyacencia.has(codigo)) {
            this.listaAdyacencia.set(codigo, new Set());
        }
    }

    // Crea una conexión no dirigida entre dos estaciones.
    conectar(a, b) {
        if (a === b) {
            throw new Error("Una estación no puede conectarse consigo misma.");
        }

        this.agregarEstacion(a);
        this.agregarEstacion(b);

        // La conexión se registra en ambos sentidos.
        this.listaAdyacencia.get(a).add(b);
        this.listaAdyacencia.get(b).add(a);
    }

    // Devuelve los vecinos de una estación.
    vecinos(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            return [];
        }

        return [...this.listaAdyacencia.get(codigo)].sort(
            (a, b) => a - b
        );
    }

    // El grado es la cantidad de vecinos directos.
    grado(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            return 0;
        }

        return this.listaAdyacencia.get(codigo).size;
    }

    // Devuelve la cantidad de estaciones del grafo.
    cantidadEstaciones() {
        return this.listaAdyacencia.size;
    }

    // Cada conexión no dirigida aparece dos veces en la lista.
    // Por eso dividimos la suma de grados entre dos.
    cantidadConexiones() {
        let sumaGrados = 0;

        for (const vecinos of this.listaAdyacencia.values()) {
            sumaGrados += vecinos.size;
        }

        return sumaGrados / 2;
    }
}

module.exports = Grafo;
