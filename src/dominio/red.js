const Grafo = require("../estructuras/Grafo");
const { estaciones } = require("../estructuras/ArbolBusqueda");

const lineas = {
    A: [10, 20, 30, 35, 40, 45, 50, 60, 65, 70, 80, 90],
    B: [50, 52, 54, 56, 58, 59],
    K: [30, 25, 27, 29],
    T: [40, 56, 65]
};

/**
 * Construye el grafo de transporte y registra
 * la línea correspondiente a cada conexión.
 */
function construirRed() {
    const red = new Grafo();

    // Corrección: el nombre está almacenado en estacion.estacion.
    const nombresEstaciones = new Map(
        estaciones.map(({ codigo, estacion }) => [
            codigo,
            estacion
        ])
    );

    for (const codigo of nombresEstaciones.keys()) {
        red.agregarEstacion(codigo);
    }

    // Cada conexión conserva la etiqueta de su línea.
    for (const [nombreLinea, estacionesLinea] of Object.entries(lineas)) {
        for (let i = 0; i < estacionesLinea.length - 1; i++) {
            red.conectar(
                estacionesLinea[i],
                estacionesLinea[i + 1],
                nombreLinea
            );
        }
    }

    return {
        red,
        lineas,
        nombresEstaciones
    };
}

module.exports = {
    construirRed,
    lineas
};