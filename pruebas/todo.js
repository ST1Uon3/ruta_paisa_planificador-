
const {
    consultarRuta,
    listarEstaciones,
    consultarRango,
    analizarEstacionesCriticas,
    validarMantenimiento
} = require("../src/dominio/planificador");

let aprobadas = 0;
let fallidas = 0;

// ======================================================
// FUNCIÓN GENERAL PARA EJECUTAR LAS PRUEBAS
// ======================================================

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(`OK   - ${nombre}`);
        aprobadas++;
    } catch (error) {
        console.log(`FALLA - ${nombre}`);
        console.log(`       ${error.message}`);
        fallidas++;
    }
}

// ======================================================
// 1. CONSULTA DE RUTAS, TRANSBORDOS Y CIERRES
// ======================================================

probar("Ruta normal entre Niquía y San Javier", () => {
    const resultado = consultarRuta(10, 59);

    if (!resultado.disponible) {
        throw new Error(resultado.motivo);
    }

    if (resultado.ruta[0] !== 10 || resultado.ruta.at(-1) !== 59) {
        throw new Error("El origen o destino de la ruta es incorrecto.");
    }

    if (resultado.tramos.length !== 7) {
        throw new Error("Se esperaban 7 tramos.");
    }

    if (resultado.transbordos.length !== 2) {
        throw new Error("Se esperaban 2 transbordos.");
    }
});

probar("Ruta alternativa al cerrar la estación 56", () => {
    const resultado = consultarRuta(29, 70, new Set([56]));

    if (!resultado.disponible) {
        throw new Error(resultado.motivo);
    }

    if (resultado.ruta.includes(56)) {
        throw new Error("La ruta atraviesa una estación cerrada.");
    }

    if (resultado.tramos.length !== 10) {
        throw new Error("Se esperaban 10 tramos.");
    }
});

probar("Rechazo de una estación inexistente", () => {
    const resultado = consultarRuta(999, 59);

    if (resultado.disponible) {
        throw new Error("Se aceptó una estación inexistente.");
    }
});

probar("Rechazo de un origen cerrado", () => {
    const resultado = consultarRuta(10, 59, new Set([10]));

    if (resultado.disponible) {
        throw new Error("Se aceptó un origen cerrado.");
    }
});

// ======================================================
// 2. LISTADO ORDENADO DE ESTACIONES
// ======================================================

probar("Listado completo y ordenado de estaciones", () => {
    const estaciones = listarEstaciones();

    if (estaciones.length !== 20) {
        throw new Error(
            `Se esperaban 20 estaciones y llegaron ${estaciones.length}.`
        );
    }

    for (let i = 1; i < estaciones.length; i++) {
        if (estaciones[i - 1].codigo > estaciones[i].codigo) {
            throw new Error("Las estaciones no están ordenadas por código.");
        }
    }
});

probar("Listado con códigos únicos", () => {
    const estaciones = listarEstaciones();
    const codigos = estaciones.map(({ codigo }) => codigo);

    if (new Set(codigos).size !== codigos.length) {
        throw new Error("Hay códigos de estación repetidos.");
    }
});

// ======================================================
// 3. CONSULTA POR RANGO DE CÓDIGOS
// ======================================================

probar("Consulta de rango entre 10 y 30", () => {
    const resultado = consultarRango(10, 30);
    const esperados = [10, 20, 25, 27, 29, 30];
    const obtenidos = resultado.map(({ codigo }) => codigo);

    if (JSON.stringify(obtenidos) !== JSON.stringify(esperados)) {
        throw new Error(`Resultado inesperado: ${obtenidos.join(", ")}`);
    }
});

probar("Rango invertido sin resultados", () => {
    const resultado = consultarRango(30, 10);

    if (resultado.length !== 0) {
        throw new Error("Un rango invertido debería devolver una lista vacía.");
    }
});

probar("Rango con códigos no enteros", () => {
    const resultado = consultarRango("10", 30);

    if (resultado.length !== 0) {
        throw new Error("Se aceptaron códigos que no son enteros.");
    }
});

// ======================================================
// 4. ANÁLISIS DE ESTACIONES CRÍTICAS
// ======================================================

probar("Detección de las 11 estaciones críticas", () => {
    const criticas = analizarEstacionesCriticas();

    if (criticas.length !== 11) {
        throw new Error(
            `Se esperaban 11 estaciones críticas y llegaron ${criticas.length}.`
        );
    }
});

probar("Identificación de Caribe como estación crítica", () => {
    const criticas = analizarEstacionesCriticas();
    const caribe = criticas.find(({ codigo }) => codigo === 30);

    if (!caribe || caribe.estacion !== "Caribe") {
        throw new Error("No se identificó correctamente la estación Caribe.");
    }
});

probar("Listado de estaciones críticas ordenado", () => {
    const criticas = analizarEstacionesCriticas();

    for (let i = 1; i < criticas.length; i++) {
        if (criticas[i - 1].codigo > criticas[i].codigo) {
            throw new Error("Las estaciones críticas no están ordenadas.");
        }
    }
});

// ======================================================
// 5. VALIDACIÓN DEL PLAN DE MANTENIMIENTO
// ======================================================

probar("Plan corregido válido", () => {
    const resultado = validarMantenimiento();

    if (resultado.ordenValido !== true) {
        throw new Error("El plan corregido no fue validado.");
    }
});

probar("Orden topológico esperado", () => {
    const resultado = validarMantenimiento();
    const esperado = ["T1", "T2", "T5", "T3", "T4", "T6"];

    if (JSON.stringify(resultado.orden) !== JSON.stringify(esperado)) {
        throw new Error(`Orden inesperado: ${resultado.orden}`);
    }
});

probar("Detección del ciclo en el plan original", () => {
    const resultado = validarMantenimiento();

    if (resultado.diagnosticoOriginal.hayCiclo !== true) {
        throw new Error("No se detectó el ciclo del plan original.");
    }

    if (!Array.isArray(resultado.diagnosticoOriginal.ciclo)) {
        throw new Error("No se devolvió la secuencia del ciclo original.");
    }
});

probar("Plan corregido sin ciclos", () => {
    const resultado = validarMantenimiento();

    if (resultado.diagnosticoCorregido.hayCiclo !== false) {
        throw new Error("El plan corregido todavía presenta un ciclo.");
    }

    if (resultado.diagnosticoCorregido.ciclo !== null) {
        throw new Error("El plan corregido no debería contener una ruta de ciclo.");
    }
});

// ======================================================
// RESUMEN GENERAL
// ======================================================

console.log("\n==================================");
console.log("RESUMEN DE PRUEBAS");
console.log("==================================");
console.log(`Pruebas aprobadas: ${aprobadas}`);
console.log(`Pruebas fallidas:  ${fallidas}`);
console.log(`Total ejecutadas:  ${aprobadas + fallidas}`);
console.log("==================================");

if (fallidas > 0) {
    console.log("RESULTADO GENERAL: FALLA");
    process.exitCode = 1;
} else {
    console.log("RESULTADO GENERAL: OK");
}
