
/**
 * MiniReto 11 - Grafo dirigido para dependencias de mantenimiento.
 *
 * Las aristas representan dependencias:
 * requisito -> tarea que necesita el requisito.
 *
 * Ejemplo:
 * T1 -> T2 significa que T2 necesita que T1 termine.
 */

class GrafoDirigido {
    constructor() {
        this.adyacencia = new Map();
    }

    /**
     * Registra una tarea en el grafo.
     */
    agregarTarea(tarea) {
        if (typeof tarea !== "string" || tarea.trim() === "") {
            throw new TypeError("La tarea debe tener un identificador válido.");
        }

        if (!this.adyacencia.has(tarea)) {
            this.adyacencia.set(tarea, new Set());
        }
    }

    /**
     * Registra una dependencia en un solo sentido.
     * requisito -> tarea
     */
    agregarDependencia(requisito, tarea) {
        this.agregarTarea(requisito);
        this.agregarTarea(tarea);

        this.adyacencia.get(requisito).add(tarea);
    }

    /**
     * Devuelve las tareas que dependen directamente de una tarea.
     */
    vecinos(tarea) {
        if (!this.adyacencia.has(tarea)) {
            return [];
        }

        return [...this.adyacencia.get(tarea)];
    }

    /**
     * Detecta ciclos mediante DFS y los devuelve como una secuencia
     * cuyo último elemento coincide con el primero.
     *
     * Estados:
     * 0 = sin visitar
     * 1 = en proceso
     * 2 = terminada
     *
     * Retorna:
     * { hayCiclo: boolean, ciclo: string[] | null }
     */
    tieneCiclo() {
        const estados = new Map();
        const camino = [];

        for (const tarea of this.adyacencia.keys()) {
            estados.set(tarea, 0);
        }

        const dfs = (tarea) => {
            estados.set(tarea, 1);
            camino.push(tarea);

            for (const dependiente of this.adyacencia.get(tarea)) {
                const estado = estados.get(dependiente);

                if (estado === 0) {
                    const resultado = dfs(dependiente);

                    if (resultado !== null) {
                        return resultado;
                    }
                } else if (estado === 1) {
                    // Encontramos una tarea que sigue en el camino:
                    // existe un ciclo y reconstruimos su recorrido.
                    const inicioCiclo = camino.indexOf(dependiente);

                    return [
                        ...camino.slice(inicioCiclo),
                        dependiente
                    ];
                }
            }

            camino.pop();
            estados.set(tarea, 2);

            return null;
        };

        for (const tarea of this.adyacencia.keys()) {
            if (estados.get(tarea) === 0) {
                const ciclo = dfs(tarea);

                if (ciclo !== null) {
                    return {
                        hayCiclo: true,
                        ciclo
                    };
                }
            }
        }

        return {
            hayCiclo: false,
            ciclo: null
        };
    }

    /**
     * Calcula un orden topológico mediante DFS.
     *
     * Una tarea aparece después de todos sus requisitos.
     * Si el grafo tiene ciclos, no existe un orden válido.
     */
    ordenDeEjecucion() {
        const diagnostico = this.tieneCiclo();

        if (diagnostico.hayCiclo) {
            throw new Error(
                `No existe un orden válido. Ciclo detectado: ${diagnostico.ciclo.join(" -> ")}`
            );
        }

        const visitadas = new Set();
        const finalizacion = [];

        const dfs = (tarea) => {
            visitadas.add(tarea);

            for (const dependiente of this.adyacencia.get(tarea)) {
                if (!visitadas.has(dependiente)) {
                    dfs(dependiente);
                }
            }

            // Se registra cuando todas sus dependencias posteriores
            // ya fueron exploradas.
            finalizacion.push(tarea);
        };

        for (const tarea of this.adyacencia.keys()) {
            if (!visitadas.has(tarea)) {
                dfs(tarea);
            }
        }

        // El orden inverso de finalización respeta las dependencias.
        return finalizacion.reverse();
    }

    /**
     * Representa las dependencias registradas.
     */
    mostrarDependencias() {
        for (const [tarea, dependientes] of this.adyacencia.entries()) {
            console.log(
                `${tarea} -> ${[...dependientes].join(", ") || "Sin dependientes"}`
            );
        }
    }
}

module.exports = GrafoDirigido;
