
const { ArbolBusqueda, estaciones } = require("./ArbolBusqueda");

// Construye el índice con el orden de inserción original.
const indice = new ArbolBusqueda();

estaciones.forEach(({ codigo, estacion }) => {
    indice.insertar(codigo, estacion);
});

console.log("\n========================================");
console.log("       PLANIFICADOR RUTA PAISA v0.1");
console.log("========================================");

// 1. Búsquedas por código.
console.log("\n===== BÚSQUEDAS POR CÓDIGO =====");

const codigosBusqueda = [50, 59, 10, 35, 33];

codigosBusqueda.forEach((codigo) => {
    const resultado = indice.buscar(codigo);

    if (resultado) {
        console.log(
            `${resultado.codigo} - ${resultado.estacion}: ` +
            `${resultado.comparaciones} comparaciones`
        );
    } else {
        console.log(
            `${codigo} - No encontrada: ` +
            `${indice.ultimaBusquedaComparaciones} comparaciones`
        );
    }
});

// 2. Consulta del mínimo.
console.log("\n===== PRIMERA ESTACIÓN =====");

const primera = indice.minimo();

if (primera) {
    console.log(`${primera.codigo} - ${primera.estacion}`);
}

// 3. Consulta del máximo.
console.log("\n===== ÚLTIMA ESTACIÓN =====");

const ultima = indice.maximo();

if (ultima) {
    console.log(`${ultima.codigo} - ${ultima.estacion}`);
}

// 4. Consulta de las estaciones de la zona norte.
console.log("\n===== ZONA NORTE: CÓDIGOS 10 A 30 =====");

const zonaNorte = indice.rango(10, 30);

zonaNorte.forEach((nodo) => {
    console.log(`${nodo.codigo} - ${nodo.estacion}`);
});

// 5. Listado completo en orden ascendente.
console.log("\n===== LISTADO COMPLETO =====");

indice.inorden((nodo) => {
    console.log(`${nodo.codigo} - ${nodo.estacion}`);
});

// 6. Información general del índice.
console.log("\n===== ESTADÍSTICAS DEL ÍNDICE =====");
console.log(`Total de estaciones: ${estaciones.length}`);
console.log(`Altura en aristas: ${indice.altura()}`);
console.log(`Niveles del árbol: ${indice.altura() + 1}`);
console.log(`Cantidad de hojas: ${indice.contarHojas()}`);

// 7. Construcción de un árbol con inserción ascendente.
console.log("\n===== ANÁLISIS DEL ÁRBOL DEGENERADO =====");

const arbolOrdenado = new ArbolBusqueda();

// Se ordenan los datos por código antes de insertarlos.
const estacionesAscendentes = [...estaciones].sort(
    (a, b) => a.codigo - b.codigo
);

estacionesAscendentes.forEach(({ codigo, estacion }) => {
    arbolOrdenado.insertar(codigo, estacion);
});

console.log("Orden de inserción: ascendente");
console.log(`Total de estaciones: ${estacionesAscendentes.length}`);
console.log(`Altura en aristas: ${arbolOrdenado.altura()}`);
console.log(`Niveles del árbol: ${arbolOrdenado.altura() + 1}`);

// Se compara el costo de dos búsquedas en el árbol degenerado.
console.log("\nBúsqueda de San Javier:");

const sanJavier = arbolOrdenado.buscar(59);

console.log(
    `${sanJavier.estacion}: ${sanJavier.comparaciones} comparaciones`
);

console.log("\nBúsqueda de La Estrella:");

const laEstrella = arbolOrdenado.buscar(90);

console.log(
    `${laEstrella.estacion}: ${laEstrella.comparaciones} comparaciones`
);

console.log("\n===== FIN DEL REPORTE =====");
