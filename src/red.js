const Grafo = require("./Grafo");
const { estaciones } = require("./ArbolBusqueda");

const red = new Grafo();

const nombresEstaciones = new Map(
    estaciones.map((estacion) => [
        estacion.codigo,
        estacion.nombre
    ])
);

// Líneas de transporte y sus estaciones en orden.
const lineas = {
    A: [10, 20, 30, 35, 40, 45, 50, 60, 65, 70, 80, 90],
    B: [50, 52, 54, 56, 58, 59],
    K: [30, 25, 27, 29],
    T: [40, 56, 65]
};

// Registrar todas las estaciones.
for (const codigo of nombresEstaciones.keys()) {
    red.agregarEstacion(codigo);
}

// Conectar estaciones consecutivas de cada línea.
for (const estacionesLinea of Object.values(lineas)) {
    for (let i = 0; i < estacionesLinea.length - 1; i++) {
        red.conectar(estacionesLinea[i], estacionesLinea[i + 1]);
    }
}

// Convierte una ruta de códigos en nombres de estaciones.
function mostrarRuta(ruta) {
    if (ruta === null) {
        return "Ruta no disponible.";
    }

    return ruta
        .map((codigo) => `${nombresEstaciones.get(codigo)} (${codigo})`)
        .join(" → ");
}

// Muestra la cantidad de paradas de una ruta.
// Se cuenta el número de conexiones entre estaciones.
function cantidadParadas(ruta) {
    return ruta === null ? 0 : ruta.length - 1;
}

function consultarRuta(origen, destino, cerradas = new Set()) {
    const ruta = red.rutaMasCorta(origen, destino, cerradas);

    console.log(
        `${nombresEstaciones.get(origen)} → ${nombresEstaciones.get(destino)}`
    );

    if (ruta === null) {
        console.log("  Resultado: no existe una ruta disponible.\n");
        return;
    }

    console.log(`  Ruta: ${mostrarRuta(ruta)}`);
    console.log(`  Número de paradas: ${cantidadParadas(ruta)}\n`);
}

// =====================================================
// INFORMACIÓN GENERAL DE LA RED
// =====================================================

console.log("========================================");
console.log("       PLANIFICADOR RUTA PAISA");
console.log("========================================");

console.log(`Estaciones: ${red.cantidadEstaciones()}`);
console.log(`Conexiones: ${red.cantidadConexiones()}`);

// =====================================================
// MINIRETO 7: CONSULTAS BFS
// =====================================================

console.log("\n========================================");
console.log("       RUTAS MÁS CORTAS CON BFS");
console.log("========================================");

consultarRuta(10, 59);
consultarRuta(29, 70);
consultarRuta(90, 58);

// =====================================================
// CIERRE DE ESTADIO
// =====================================================

console.log("\n========================================");
console.log("       SIMULACIÓN: ESTADIO CERRADA");
console.log("========================================");

const estacionesCerradas = new Set([56]);

consultarRuta(29, 70, estacionesCerradas);
consultarRuta(10, 59, estacionesCerradas);

// =====================================================
// CASOS BORDE
// =====================================================

console.log("\n========================================");
console.log("       PRUEBAS DE CASOS BORDE");
console.log("========================================");

// Caso 1: origen igual al destino.
console.log("\n1. Origen igual al destino:");
consultarRuta(10, 10);

// Caso 2: estación inexistente.
console.log("2. Estación inexistente:");
consultarRuta(999, 10);

// Caso 3: destino inalcanzable por cierre.
console.log("3. Destino inalcanzable:");
consultarRuta(10, 59, estacionesCerradas);

// Caso adicional: origen cerrado.
console.log("4. Origen cerrado:");
consultarRuta(56, 59, estacionesCerradas);

module.exports = {
    red,
    lineas,
    nombresEstaciones
};