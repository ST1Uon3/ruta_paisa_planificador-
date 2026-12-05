
class Grafo {
    constructor() {
        this.listaAdyacencia = new Map();

        // Cada conexión conserva las líneas que la utilizan.
        this.lineasConexion = new Map();
    }

    claveConexion(origen, destino) {
        const menor = Math.min(origen, destino);
        const mayor = Math.max(origen, destino);

        return `${menor}-${mayor}`;
    }

    agregarEstacion(codigo) {
        if (!this.listaAdyacencia.has(codigo)) {
            this.listaAdyacencia.set(codigo, new Set());
        }
    }

    conectar(origen, destino, linea = "Sin línea") {
        if (
            !this.listaAdyacencia.has(origen) ||
            !this.listaAdyacencia.has(destino)
        ) {
            throw new Error("No se puede conectar una estación inexistente.");
        }

        // Las conexiones son bidireccionales.
        this.listaAdyacencia.get(origen).add(destino);
        this.listaAdyacencia.get(destino).add(origen);

        const clave = this.claveConexion(origen, destino);

        if (!this.lineasConexion.has(clave)) {
            this.lineasConexion.set(clave, new Set());
        }

        // Una conexión puede pertenecer a más de una línea.
        this.lineasConexion.get(clave).add(linea);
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
        return this.vecinos(codigo).length;
    }

    obtenerLineas(origen, destino) {
        const clave = this.claveConexion(origen, destino);

        return [...(this.lineasConexion.get(clave) || [])].sort();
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

        if (
            !this.listaAdyacencia.has(origen) ||
            !this.listaAdyacencia.has(destino) ||
            cerradas.has(origen) ||
            cerradas.has(destino)
        ) {
            return null;
        }

        if (origen === destino) {
            return [origen];
        }

        const cola = [origen];
        let inicioCola = 0;

        const visitados = new Set([origen]);
        const padres = new Map();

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

                if (vecino === destino) {
                    const ruta = [];
                    let actualRuta = destino;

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

        return null;
    }
}

module.exports = Grafo;
