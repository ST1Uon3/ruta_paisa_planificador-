class Grafo {
    constructor() {
        // Cada estación tiene un conjunto de estaciones vecinas.
        this.listaAdyacencia = new Map();
    }

    agregarEstacion(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            this.listaAdyacencia.set(codigo, new Set());
        }
    }

    conectar(origen, destino) {
        if (
            !this.listaAdyacencia.has(origen) ||
            !this.listaAdyacencia.has(destino)
        ) {
            throw new Error("No se puede conectar una estación inexistente.");
        }

        // El grafo es no dirigido: la conexión se registra en ambos sentidos.
        this.listaAdyacencia.get(origen).add(destino);
        this.listaAdyacencia.get(destino).add(origen);
    }

    vecinos(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            return [];
        }

        return [...this.listaAdyacencia.get(codigo)].sort((a, b) => a - b);
    }

    grado(codigo) {
        return this.vecinos(codigo).length;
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

    dfs(inicio, cerradas = new Set()) {
        cerradas = new Set(cerradas);

        if (
            !this.listaAdyacencia.has(inicio) ||
            cerradas.has(inicio)
        ) {
            return [];
        }

        const visitados = new Set();

        const explorar = (actual) => {
            visitados.add(actual);

            for (const vecino of this.vecinos(actual)) {
                if (!visitados.has(vecino) && !cerradas.has(vecino)) {
                    explorar(vecino);
                }
            }
        };

        explorar(inicio);

        return [...visitados];
    }

    dfsIterativo(inicio, cerradas = new Set()) {
        cerradas = new Set(cerradas);

        if (
            !this.listaAdyacencia.has(inicio) ||
            cerradas.has(inicio)
        ) {
            return [];
        }

        const visitados = new Set();
        const pila = [inicio];

        while (pila.length > 0) {
            const actual = pila.pop();

            if (visitados.has(actual) || cerradas.has(actual)) {
                continue;
            }

            visitados.add(actual);

            // Se invierte el orden para conservar el recorrido ascendente.
            const vecinos = this.vecinos(actual).reverse();

            for (const vecino of vecinos) {
                if (!visitados.has(vecino) && !cerradas.has(vecino)) {
                    pila.push(vecino);
                }
            }
        }

        return [...visitados];
    }

    componentes(cerradas = new Set()) {
        cerradas = new Set(cerradas);

        const visitados = new Set();
        const resultado = [];

        const codigos = [...this.listaAdyacencia.keys()].sort(
            (a, b) => a - b
        );

        for (const codigo of codigos) {
            if (cerradas.has(codigo) || visitados.has(codigo)) {
                continue;
            }

            const componente = this.dfs(codigo, cerradas);

            for (const estacion of componente) {
                visitados.add(estacion);
            }

            resultado.push(componente);
        }

        return resultado;
    }

    rutaMasCorta(origen, destino, cerradas = new Set()) {
        cerradas = new Set(cerradas);

        // Validar que las estaciones existan.
        if (
            !this.listaAdyacencia.has(origen) ||
            !this.listaAdyacencia.has(destino)
        ) {
            return null;
        }

        // Una estación cerrada no puede utilizarse como punto de partida
        // ni como destino.
        if (cerradas.has(origen) || cerradas.has(destino)) {
            return null;
        }

        // Si el origen y el destino son iguales, la ruta tiene una estación.
        if (origen === destino) {
            return [origen];
        }

        const cola = [origen];
        let inicioCola = 0;

        const visitados = new Set([origen]);
        const padres = new Map();

        // BFS: primero se exploran las estaciones más cercanas al origen.
        while (inicioCola < cola.length) {
            const actual = cola[inicioCola];
            inicioCola++;

            for (const vecino of this.vecinos(actual)) {
                if (cerradas.has(vecino) || visitados.has(vecino)) {
                    continue;
                }

                visitados.add(vecino);
                padres.set(vecino, actual);
                cola.push(vecino);

                // Al descubrir el destino ya conocemos su ruta mínima.
                if (vecino === destino) {
                    const ruta = [];
                    let actualRuta = destino;

                    // Reconstruir el camino desde el destino hasta el origen.
                    while (actualRuta !== undefined) {
                        ruta.push(actualRuta);

                        if (actualRuta === origen) {
                            break;
                        }

                        actualRuta = padres.get(actualRuta);
                    }

                    return ruta.reverse();
                }
            }
        }

        // La cola se agotó: no existe una ruta disponible.
        return null;
    }
}

module.exports = Grafo;