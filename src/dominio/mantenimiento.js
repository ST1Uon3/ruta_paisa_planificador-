const GrafoDirigido = require("../estructuras/GrafoDirigido");

const tareas = {
    T1: "Cerrar el tramo Caribe-Universidad",
    T2: "Cambiar rieles del tramo",
    T3: "Actualizar el software de señalización",
    T4: "Probar la señalización",
    T5: "Instalar sensores nuevos",
    T6: "Reabrir el tramo"
};

const dependenciasOriginales = [
    ["T1", "T2"],
    ["T5", "T3"],
    ["T2", "T4"],
    ["T3", "T4"],
    ["T4", "T5"],
    ["T4", "T6"]
];

const dependenciasCorregidas = [
    ["T1", "T2"],
    ["T2", "T5"],
    ["T5", "T3"],
    ["T2", "T4"],
    ["T3", "T4"],
    ["T4", "T6"]
];

/**
 * Construye un grafo dirigido con todas las tareas
 * y las dependencias suministradas.
 */
function construirPlan(dependencias) {
    const grafo = new GrafoDirigido();

    for (const tarea of Object.keys(tareas)) {
        grafo.agregarTarea(tarea);
    }

    for (const [requisito, tarea] of dependencias) {
        grafo.agregarDependencia(requisito, tarea);
    }

    return grafo;
}

/**
 * Verifica que todas las dependencias se respeten.
 */
function verificarOrden(grafo, orden) {
    if (!Array.isArray(orden)) {
        return false;
    }

    const posiciones = new Map();

    orden.forEach((tarea, indice) => {
        posiciones.set(tarea, indice);
    });

    if (posiciones.size !== grafo.adyacencia.size) {
        return false;
    }

    for (const [requisito, dependientes] of grafo.adyacencia) {
        for (const tarea of dependientes) {
            if (
                !posiciones.has(requisito) ||
                !posiciones.has(tarea) ||
                posiciones.get(requisito) >= posiciones.get(tarea)
            ) {
                return false;
            }
        }
    }

    return true;
}

/**
 * Analiza el plan original y el plan corregido.
 */
function analizarMantenimiento() {
    const original = construirPlan(dependenciasOriginales);
    const corregido = construirPlan(dependenciasCorregidas);

    const diagnosticoOriginal = original.tieneCiclo();
    const diagnosticoCorregido = corregido.tieneCiclo();

    const orden = diagnosticoCorregido.hayCiclo
        ? null
        : corregido.ordenDeEjecucion();

    return {
        original,
        corregido,
        diagnosticoOriginal,
        diagnosticoCorregido,
        orden,
        ordenValido: orden !== null &&
            verificarOrden(corregido, orden)
    };
}

function ejecutarMantenimiento() {
    const resultado = analizarMantenimiento();

    console.log("========================================");
    console.log("PLAN DE MANTENIMIENTO RUTA PAISA");
    console.log("========================================");

    console.log("\n1. DIAGNÓSTICO ORIGINAL");

    if (resultado.diagnosticoOriginal.hayCiclo) {
        console.log("Ciclo detectado:");
        console.log(resultado.diagnosticoOriginal.ciclo.join(" -> "));
    } else {
        console.log("No se detectaron ciclos.");
    }

    console.log("\n2. PLAN CORREGIDO");

    if (resultado.diagnosticoCorregido.hayCiclo) {
        console.log("El plan corregido todavía tiene ciclos.");
        return;
    }

    console.log("No se detectaron ciclos.");

    console.log("\n3. ORDEN DE EJECUCIÓN");

    resultado.orden.forEach((tarea, indice) => {
        console.log(`${indice + 1}. ${tarea} - ${tareas[tarea]}`);
    });

    console.log(
        "\nVerificación:",
        resultado.ordenValido ? "OK" : "FALLA"
    );
}

module.exports = {
    tareas,
    dependenciasOriginales,
    dependenciasCorregidas,
    analizarMantenimiento,
    ejecutarMantenimiento
};

// La demostración solo se ejecuta al iniciar este archivo directamente.
if (require.main === module) {
    ejecutarMantenimiento();
}