/**
 * Cola FIFO para recorridos de grafos.
 *
 * Utiliza un índice de lectura para evitar shift(),
 * cuya operación puede desplazar todos los elementos.
 */
class Cola {
    constructor() {
        this.elementos = [];
        this.inicio = 0;
    }

    encolar(elemento) {
        this.elementos.push(elemento);
    }

    desencolar() {
        if (this.estaVacia()) {
            return undefined;
        }

        const elemento = this.elementos[this.inicio];
        this.inicio++;

        // Reinicia el almacenamiento cuando se consume toda la cola.
        if (this.inicio === this.elementos.length) {
            this.elementos = [];
            this.inicio = 0;
        }

        return elemento;
    }

    estaVacia() {
        return this.inicio >= this.elementos.length;
    }

    tamano() {
        return this.elementos.length - this.inicio;
    }
}

module.exports = Cola;