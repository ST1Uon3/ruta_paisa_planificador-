const {
    ArbolBusqueda,
    estaciones
} = require("../estructuras/ArbolBusqueda");

/**
 * Construye el índice de estaciones.
 * No imprime resultados al importarse.
 */
function construirIndice() {
    const indice = new ArbolBusqueda();

    estaciones.forEach(({ codigo, estacion }) => {
        indice.insertar(codigo, estacion);
    });

    return indice;
}

module.exports = {
    construirIndice,
    estaciones
};

// Demostración independiente.
if (require.main === module) {
    const indice = construirIndice();

    console.log("=== ÍNDICE DE ESTACIONES RUTA PAISA ===");

    indice.inorden((nodo) => {
        console.log(`${nodo.codigo} - ${nodo.estacion}`);
    });

    console.log(`\nTotal: ${estaciones.length}`);
    console.log(`Altura: ${indice.altura()}`);
}