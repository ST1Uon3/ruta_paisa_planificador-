
const { construirIndice, estaciones } = require("./indice");
const { construirRed } = require("./red");
const { analizarMantenimiento } = require("./mantenimiento");

// Se construyen una sola vez las estructuras que utiliza el sistema.
const indice = construirIndice();
const { red, nombresEstaciones } = construirRed();

/**
 * Devuelve el nombre de una estación acompañado de su código.
 */
function mostrarCodigo(codigo) {
    const nombre = nombresEstaciones.get(codigo);

    return nombre
        ? `${codigo} - ${nombre}`
        : `Código ${codigo}`;
}

/**
 * Consulta la ruta más corta entre dos estaciones.
 * Tiene en cuenta las estaciones cerradas.
 */
function consultarRuta(origen, destino, cerradas = new Set()) {
    if (!Number.isInteger(origen) || !Number.isInteger(destino)) {
        return {
            disponible: false,
            motivo: "Los códigos deben ser números enteros."
        };
    }

    if (!red.listaAdyacencia.has(origen)) {
        return {
            disponible: false,
            motivo: `No existe la estación ${origen}.`
        };
    }

    if (!red.listaAdyacencia.has(destino)) {
        return {
            disponible: false,
            motivo: `No existe la estación ${destino}.`
        };
    }

    const estacionesCerradas = new Set(cerradas);

    if (estacionesCerradas.has(origen) || estacionesCerradas.has(destino)) {
        return {
            disponible: false,
            motivo: "El origen o el destino se encuentra cerrado."
        };
    }

    const ruta = red.rutaMasCorta(origen, destino, estacionesCerradas);

    if (ruta === null) {
        return {
            disponible: false,
            motivo: "No existe una ruta disponible entre las estaciones."
        };
    }

    const tramos = [];
    const transbordos = [];
    let lineaActual = null;

    for (let i = 0; i < ruta.length - 1; i++) {
        const estacionOrigen = ruta[i];
        const estacionDestino = ruta[i + 1];

        const lineasDisponibles = red.obtenerLineas(
            estacionOrigen,
            estacionDestino
        );

        // Se conserva la línea anterior cuando también sirve para el tramo.
        const linea = lineasDisponibles.includes(lineaActual)
            ? lineaActual
            : lineasDisponibles[0] || "Sin línea";

        if (lineaActual !== null && linea !== lineaActual) {
            transbordos.push({
                estacion: estacionOrigen,
                desde: lineaActual,
                hacia: linea
            });
        }

        tramos.push({
            origen: estacionOrigen,
            destino: estacionDestino,
            linea
        });

        lineaActual = linea;
    }

    return {
        disponible: true,
        ruta,
        paradas: ruta.length - 1,
        tramos,
        transbordos
    };
}

/**
 * Devuelve todas las estaciones ordenadas por código.
 * El recorrido inorden del ABB produce el orden ascendente.
 */
function listarEstaciones() {
    const resultado = [];

    indice.inorden((nodo) => {
        resultado.push({
            codigo: nodo.codigo,
            estacion: nodo.estacion
        });
    });

    return resultado;
}

/**
 * Consulta las estaciones cuyos códigos están dentro del rango.
 */
function consultarRango(desde, hasta) {
    if (!Number.isInteger(desde) || !Number.isInteger(hasta)) {
        return [];
    }

    return indice.rango(desde, hasta).map((nodo) => ({
        codigo: nodo.codigo,
        estacion: nodo.estacion
    }));
}

/**
 * Identifica las estaciones críticas.
 * Una estación es crítica cuando su cierre aumenta
 * la cantidad de componentes conectados de la red.
 */
function analizarEstacionesCriticas() {
    const componentesOriginales = red.componentes().length;
    const criticas = [];

    for (const estacion of estaciones) {
        const cerradas = new Set([estacion.codigo]);
        const componentes = red.componentes(cerradas).length;

        if (componentes > componentesOriginales) {
            criticas.push({
                codigo: estacion.codigo,
                estacion: estacion.estacion,
                componentes
            });
        }
    }

    return criticas.sort((a, b) => a.codigo - b.codigo);
}

/**
 * Analiza el plan de mantenimiento original y el corregido.
 */
function validarMantenimiento() {
    return analizarMantenimiento();
}

module.exports = {
    consultarRuta,
    listarEstaciones,
    consultarRango,
    analizarEstacionesCriticas,
    validarMantenimiento,
    mostrarCodigo
};
