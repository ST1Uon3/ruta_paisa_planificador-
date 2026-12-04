
class Grafo {
    constructor() {
        // Cada código de estación apunta a un conjunto de vecinos.
        this.listaAdyacencia = new Map();
    }

    agregarEstacion(codigo) {
        if (!Number.isInteger(codigo)) {
            throw new Error("El código de estación debe ser un entero.");
        }

        if (!this.listaAdyacencia.has(codigo)) {
            this.listaAdyacencia.set(codigo, new Set());
        }
    }

    conectar(a, b) {
        if (a === b) {
            throw new Error("Una estación no puede conectarse consigo misma.");
        }

        this.agregarEstacion(a);
        this.agregarEstacion(b);

        // El grafo es no dirigido: se registra en ambos sentidos.
        this.listaAdyacencia.get(a).add(b);
        this.listaAdyacencia.get(b).add(a);
    }

    vecinos(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            return [];
        }

        return [...this.listaAdyacencia.get(codigo)].sort(
            (a, b) => a - b
        );
    }

    grado(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            return 0;
        }

        return this.listaAdyacencia.get(codigo).size;
    }

    cantidadEstaciones() {
        return this.listaAdyacencia.size;
    }

    cantidadConexiones() {
        let sumaGrados = 0;

        for (const vecinos of this.listaAdyacencia.values()) {
            sumaGrados += vecinos.size;
        }

        return sumaGrados / 2;
    }

    // DFS recursivo: explora primero una rama hasta donde sea posible.
    dfs(inicio, cerradas = new Set()) {
        const estacionesCerradas = new Set(cerradas);
        const visitados = new Set();

        if (
            !this.listaAdyacencia.has(inicio) ||
            estacionesCerradas.has(inicio)
        ) {
            return [];
        }

        const recorrer = (actual) => {
            visitados.add(actual);

            for (const vecino of this.vecinos(actual)) {
                if (
                    !visitados.has(vecino) &&
                    !estacionesCerradas.has(vecino)
                ) {
                    recorrer(vecino);
                }
            }
        };

        recorrer(inicio);

        return [...visitados];
    }

    // DFS iterativo: utiliza un arreglo como pila explícita.
    dfsIterativo(inicio, cerradas = new Set()) {
        const estacionesCerradas = new Set(cerradas);
        const visitados = new Set();

        if (
            !this.listaAdyacencia.has(inicio) ||
            estacionesCerradas.has(inicio)
        ) {
            return [];
        }

        const pila = [inicio];
        visitados.add(inicio);

        while (pila.length > 0) {
            const actual = pila.pop();

            // Se invierte el orden para explorar los vecinos
            // de menor a mayor, igual que en el DFS recursivo.
            const vecinos = this.vecinos(actual).reverse();

            for (const vecino of vecinos) {
                if (
                    !visitados.has(vecino) &&
                    !estacionesCerradas.has(vecino)
                ) {
                    visitados.add(vecino);
                    pila.push(vecino);
                }
            }
        }

        return [...visitados];
    }

    // Obtiene todos los componentes conectados del grafo.
    componentes(cerradas = new Set()) {
        const estacionesCerradas = new Set(cerradas);
        const visitados = new Set();
        const grupos = [];

        const codigos = [...this.listaAdyacencia.keys()].sort(
            (a, b) => a - b
        );

        for (const codigo of codigos) {
            if (
                estacionesCerradas.has(codigo) ||
                visitados.has(codigo)
            ) {
                continue;
            }

            // Cada DFS genera un nuevo componente conectado.
            const componente = this.dfs(codigo, estacionesCerradas);

            componente.forEach((estacion) => {
                visitados.add(estacion);
            });

            grupos.push(componente);
        }

        return grupos;
    }
}

module.exports = Grafo;
