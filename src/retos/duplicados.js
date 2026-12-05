
/**
 * MiniReto 9 - Detección de validaciones duplicadas.
 *
 * Una validación se considera duplicada cuando coinciden:
 * tarjeta, estación y hora.
 *
 * Se devuelve únicamente cada aparición posterior a la primera.
 */

/**
 * Identifica las validaciones duplicadas mediante un Set.
 *
 * @param {Array} validaciones - Registros de validación.
 * @returns {Array} Registros duplicados, sin incluir la primera aparición.
 */
function validacionesDuplicadas(validaciones) {
    if (!Array.isArray(validaciones)) {
        throw new TypeError("Las validaciones deben estar en un arreglo.");
    }

    const clavesVistas = new Set();
    const duplicadas = [];

    for (const validacion of validaciones) {
        const { tarjeta, estacion, hora, valor } = validacion;

        if (
            tarjeta === undefined ||
            estacion === undefined ||
            hora === undefined ||
            typeof valor !== "number" ||
            !Number.isFinite(valor)
        ) {
            throw new TypeError("Cada validación debe tener tarjeta, estacion, hora y un valor numérico válido.");
        }

        // La combinación de estos tres datos identifica una validación.
        const clave = `${tarjeta}|${estacion}|${hora}`;

        if (clavesVistas.has(clave)) {
            duplicadas.push(validacion);
        } else {
            clavesVistas.add(clave);
        }
    }

    return duplicadas;
}

/**
 * Calcula el valor cobrado de más por las validaciones duplicadas.
 *
 * @param {Array} validaciones - Registros de validación.
 * @returns {number} Total que debe corregirse.
 */
function montoACorregir(validaciones) {
    const duplicadas = validacionesDuplicadas(validaciones);

    return duplicadas.reduce(
        (total, validacion) => total + validacion.valor,
        0
    );
}

// Datos proporcionados en el enunciado.
const datosEjemplo = [
    { tarjeta: "T-101", estacion: 50, hora: "07:02", valor: 3000 },
    { tarjeta: "T-205", estacion: 30, hora: "07:02", valor: 3000 },
    { tarjeta: "T-101", estacion: 50, hora: "07:02", valor: 3000 },
    { tarjeta: "T-330", estacion: 56, hora: "07:05", valor: 3000 },
    { tarjeta: "T-205", estacion: 30, hora: "07:09", valor: 3000 },
    { tarjeta: "T-412", estacion: 10, hora: "07:10", valor: 3000 },
    { tarjeta: "T-330", estacion: 56, hora: "07:05", valor: 3000 },
    { tarjeta: "T-101", estacion: 60, hora: "07:31", valor: 3000 }
];

// La demostración solo se ejecuta cuando se ejecuta este archivo directamente.
if (require.main === module) {
    const duplicadas = validacionesDuplicadas(datosEjemplo);
    const total = montoACorregir(datosEjemplo);

    console.log("=== DETECCIÓN DE VALIDACIONES DUPLICADAS ===\n");

    console.log("Registros duplicados:");

    duplicadas.forEach((registro, indice) => {
        console.log(
            `${indice + 1}. Tarjeta: ${registro.tarjeta} | ` +
            `Estación: ${registro.estacion} | ` +
            `Hora: ${registro.hora} | ` +
            `Valor: $${registro.valor.toLocaleString("es-CO")}`
        );
    });

    console.log(`\nCantidad de duplicados: ${duplicadas.length}`);
    console.log(`Monto a corregir: $${total.toLocaleString("es-CO")}`);

    console.log("\n=== VERIFICACIÓN DE CASOS BORDE ===");

    console.log(
        "Lista vacía:",
        validacionesDuplicadas([]).length === 0 ? "Correcto" : "Error"
    );

    console.log(
        "Una validación:",
        validacionesDuplicadas([datosEjemplo[0]]).length === 0
            ? "Correcto"
            : "Error"
    );

    console.log(
        "Misma tarjeta y estación, distinta hora:",
        validacionesDuplicadas([
            datosEjemplo[1],
            datosEjemplo[4]
        ]).length === 0
            ? "Correcto"
            : "Error"
    );

    console.log(
        "Misma tarjeta y hora, distinta estación:",
        validacionesDuplicadas([
            datosEjemplo[0],
            datosEjemplo[7]
        ]).length === 0
            ? "Correcto"
            : "Error"
    );

    console.log(
        "Tres apariciones de la misma clave:",
        validacionesDuplicadas([
            datosEjemplo[0],
            datosEjemplo[2],
            datosEjemplo[0]
        ]).length === 2
            ? "Correcto"
            : "Error"
    );

    console.log(
        "\nPrueba del monto:",
        total === 6000 ? "Correcto ($6.000)" : "Error"
    );
}

module.exports = {
    validacionesDuplicadas,
    montoACorregir,
    datosEjemplo
};
