
/**
 * MiniReto 11 - Diagnóstico del plan de mantenimiento.
 *
 * Compara el plan original con una propuesta corregida.
 */

const GrafoDirigido = require("./GrafoDirigido");

const tareas = {
    T1: "Cerrar el tramo Caribe–Universidad",
    T2: "Cambiar rieles del tramo",
    T3: "Actualizar el software de señalización",
    T4: "Probar la señalización",
    T5: "Instalar sensores nuevos",
    T6: "Reabrir el tramo"
};

/**
 * Construye un grafo a partir de las dependencias.
 *
 * Cada pareja [requisito, tarea] representa:
 * requisito -> tarea.
 */
function construirPlan(dependencias) {
    const grafo = new GrafoDirigido();

    // Registramos todas las tareas, incluso las que no tienen requisitos.
    for (const tarea of Object.keys(tareas)) {
        grafo.agregarTarea(tarea);
    }

    for (const [requisito, tarea] of dependencias) {
        grafo.agregarDependencia(requisito, tarea);
    }

    return grafo;
}

// Plan original entregado por mantenimiento.
const dependenciasOriginales = [
    ["T1", "T2"],
    ["T5", "T3"],
    ["T2", "T4"],
    ["T3", "T4"],
    ["T4", "T5"],
    ["T4", "T6"]
];

// Propuesta corregida:
// Los sensores se instalan después de cambiar los rieles,
// pero antes de actualizar el software.
const dependenciasCorregidas = [
    ["T1", "T2"],
    ["T2", "T5"],
    ["T5", "T3"],
    ["T2", "T4"],
    ["T3", "T4"],
    ["T4", "T6"]
];

/**
 * Comprueba que un orden de ejecución respete todas las dependencias.
 */
function verificarOrden(grafo, orden) {
    const posiciones = new Map();

    orden.forEach((tarea, indice) => {
        posiciones.set(tarea, indice);
    });

    for (const [requisito, dependientes] of grafo.adyacencia.entries()) {
        for (const tarea of dependientes) {
            if (posiciones.get(requisito) >= posiciones.get(tarea)) {
                return false;
            }
        }
    }

    return true;
}

function ejecutarMantenimiento() {
    console.log("==========================================");
    console.log("DIAGNÓSTICO DEL PLAN DE MANTENIMIENTO");
    console.log("==========================================\n");

    // 1. Analizar el plan original.
    console.log("1. PLAN ORIGINAL");
    const original = construirPlan(dependenciasOriginales);

    original.mostrarDependencias();

    const diagnosticoOriginal = original.tieneCiclo();

    if (diagnosticoOriginal.hayCiclo) {
        console.log("\nERROR: se detectó una dependencia circular.");
        console.log(
            "Ciclo:",
            diagnosticoOriginal.ciclo.join(" -> ")
        );
    } else {
        console.log("\nEl plan original no tiene ciclos.");
    }

    // 2. Mostrar la propuesta de corrección.
    console.log("\n2. PROPUESTA DE CORRECCIÓN");

    console.log(
        "Se cambia la dependencia de T5: ahora instalar sensores " +
        "requiere que termine T2, no T4."
    );

    console.log(
        "Así, los sensores pueden instalarse después del cambio de rieles " +
        "y antes de actualizar el software."
    );

    // 3. Construir y analizar el plan corregido.
    console.log("\n3. PLAN CORREGIDO");

    const corregido = construirPlan(dependenciasCorregidas);

    corregido.mostrarDependencias();

    const diagnosticoCorregido = corregido.tieneCiclo();

    if (diagnosticoCorregido.hayCiclo) {
        console.log(
            "\nERROR: el plan corregido todavía contiene un ciclo:",
            diagnosticoCorregido.ciclo.join(" -> ")
        );
        return;
    }

    console.log("\nCorrecto: el plan corregido no contiene ciclos.");

    // 4. Obtener el orden topológico.
    console.log("\n4. ORDEN DE EJECUCIÓN");

    const orden = corregido.ordenDeEjecucion();

    orden.forEach((tarea, indice) => {
        console.log(
            `${indice + 1}. ${tarea} - ${tareas[tarea]}`
        );
    });

    // 5. Verificar automáticamente las dependencias.
    console.log("\n5. VERIFICACIÓN DEL ORDEN");

    const ordenValido = verificarOrden(corregido, orden);

    console.log(
        ordenValido
            ? "Correcto: todas las tareas aparecen después de sus requisitos."
            : "Error: el orden no respeta todas las dependencias."
    );

    console.log("\n==========================================");
    console.log("FIN DEL DIAGNÓSTICO");
    console.log("==========================================");
}

module.exports = ejecutarMantenimiento;

// Permite ejecutar este archivo directamente para realizar pruebas.
if (require.main === module) {
    ejecutarMantenimiento();
}
