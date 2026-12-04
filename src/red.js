
const Grafo = require("./Grafo");
const { estaciones } = require("./ArbolBusqueda");

// Traduce los códigos numéricos a nombres de estaciones.
const nombresEstaciones = new Map(
    estaciones.map(({ codigo, estacion }) => [codigo, estacion])
);

const red = new Grafo();

// Registra las 20 estaciones del índice.
estaciones.forEach(({ codigo }) => {
    red.agregarEstacion(codigo);
});

// Líneas de transporte.
const lineas = {
    A: [10, 20, 30, 35, 40, 45, 50, 60, 65, 70, 80, 90],
    B: [50, 52, 54, 56, 58, 59],
    K: [30, 25, 27, 29],
    T: [40, 56, 65]
};

// Cada pareja consecutiva representa una conexión.
for (const codigos of Object.values(lineas)) {
    for (let i = 0; i < codigos.length - 1; i++) {
        red.conectar(codigos[i], codigos[i + 1]);
    }
}

// Función auxiliar para mostrar códigos y nombres.
function mostrarEstaciones(codigos) {
    return codigos.map((codigo) => {
        return `${nombresEstaciones.get(codigo)} (${codigo})`;
    });
}

// Muestra los componentes con sus respectivas estaciones.
function mostrarComponentes(componentes) {
    componentes.forEach((componente, indice) => {
        console.log(
            `Componente ${indice + 1} (${componente.length} estaciones):`
        );

        console.log(`  ${mostrarEstaciones(componente).join(", ")}`);
    });
}

console.log("\n========================================");
console.log("       PLANIFICADOR RUTA PAISA");
console.log("       DÍA 2 - MINIRETO 6");
console.log("========================================");

// 1. Información general.
console.log("\n===== ESTADO INICIAL DE LA RED =====");
console.log(`Estaciones: ${red.cantidadEstaciones()}`);
console.log(`Conexiones: ${red.cantidadConexiones()}`);

// 2. DFS desde Santo Domingo.
const inicio = 29;

console.log("\n===== DFS RECURSIVO DESDE SANTO DOMINGO =====");

const recorridoRecursivo = red.dfs(inicio);

console.log(
    `Estaciones alcanzables: ${recorridoRecursivo.length}`
);

console.log(mostrarEstaciones(recorridoRecursivo).join(" -> "));

// 3. DFS iterativo desde Santo Domingo.
console.log("\n===== DFS ITERATIVO DESDE SANTO DOMINGO =====");

const recorridoIterativo = red.dfsIterativo(inicio);

console.log(
    `Estaciones alcanzables: ${recorridoIterativo.length}`
);

console.log(mostrarEstaciones(recorridoIterativo).join(" -> "));

// 4. Verificación de equivalencia.
const conjuntoRecursivo = new Set(recorridoRecursivo);
const conjuntoIterativo = new Set(recorridoIterativo);

const mismosResultados =
    conjuntoRecursivo.size === conjuntoIterativo.size &&
    [...conjuntoRecursivo].every((codigo) => {
        return conjuntoIterativo.has(codigo);
    });

console.log("\n===== COMPARACIÓN DE IMPLEMENTACIONES =====");
console.log(
    `¿DFS recursivo e iterativo visitan las mismas estaciones?: ${mismosResultados}`
);

// 5. Componentes de la red completa.
console.log("\n===== COMPONENTES DE LA RED COMPLETA =====");

const componentesIniciales = red.componentes();

mostrarComponentes(componentesIniciales);

// 6. Simulación del cierre de Estadio.
const estacionCerrada = 56;
const cerradas = new Set([estacionCerrada]);

console.log("\n===== SIMULACIÓN: CIERRE DE ESTADIO =====");
console.log(
    `Estación cerrada: ${nombresEstaciones.get(estacionCerrada)} (${estacionCerrada})`
);

const componentesCierre = red.componentes(cerradas);

mostrarComponentes(componentesCierre);

// Se identifica el componente principal, que contiene el inicio.
const componentePrincipal = red.dfs(inicio, cerradas);
const estacionesDesconectadas = [];

for (const componente of componentesCierre) {
    if (!componente.includes(inicio)) {
        estacionesDesconectadas.push(...componente);
    }
}

console.log("\nEstaciones fuera del componente principal:");

console.log(
    mostrarEstaciones(estacionesDesconectadas).join(", ")
);

// 7. Análisis de todas las estaciones críticas.
console.log("\n===== ANÁLISIS DE ESTACIONES CRÍTICAS =====");

const estacionesCriticas = [];

for (const { codigo, estacion } of estaciones) {
    const componentes = red.componentes(new Set([codigo]));

    if (componentes.length > componentesIniciales.length) {
        estacionesCriticas.push({
            codigo,
            estacion,
            componentes
        });
    }
}

if (estacionesCriticas.length === 0) {
    console.log("No se encontraron estaciones críticas.");
} else {
    estacionesCriticas.forEach((critica) => {
        console.log(
            `\n${critica.estacion} (${critica.codigo}): ` +
            `${critica.componentes.length} componentes`
        );

        mostrarComponentes(critica.componentes);
    });
}

// 8. Resumen.
console.log("\n===== RESUMEN FINAL =====");
console.log(`Estaciones iniciales: ${red.cantidadEstaciones()}`);
console.log(`Conexiones iniciales: ${red.cantidadConexiones()}`);
console.log(`Componentes iniciales: ${componentesIniciales.length}`);
console.log(`Componentes al cerrar Estadio: ${componentesCierre.length}`);
console.log(`Estaciones críticas: ${estacionesCriticas.length}`);

console.log("\n===== FIN DEL REPORTE =====");

module.exports = {
    red,
    lineas,
    nombresEstaciones
};
