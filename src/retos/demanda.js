
/**
 * MINIRETO 10 - SEGUNDA ENTREVISTA TÉCNICA
 *
 * Problemas:
 * 1. Encontrar la ventana consecutiva de k minutos con mayor demanda.
 * 2. Encontrar las k estaciones más utilizadas.
 *
 * Estructuras utilizadas:
 * - Ventana deslizante.
 * - Map para frecuencias.
 * - Set para seleccionar estaciones de la red.
 */

/**
 * Encuentra el intervalo consecutivo de k minutos con mayor cantidad
 * de validaciones.
 *
 * @param {number[]} porMinuto - Validaciones registradas por minuto.
 * @param {number} k - Tamaño de la ventana.
 * @returns {{inicio: string, total: number, indiceInicio: number} | null}
 */
function horaPico(porMinuto, k) {
    if (!Array.isArray(porMinuto)) {
        throw new TypeError("Los datos deben ser un arreglo.");
    }

    if (
        !Number.isInteger(k) ||
        k <= 0 ||
        k > porMinuto.length
    ) {
        throw new RangeError("El tamaño de la ventana no es válido.");
    }

    if (
        porMinuto.some(
            valor => typeof valor !== "number" ||
                !Number.isFinite(valor) ||
                valor < 0
        )
    ) {
        throw new TypeError("Cada cantidad de validaciones debe ser un número no negativo.");
    }

    // Calculamos la primera ventana.
    let sumaActual = 0;

    for (let i = 0; i < k; i++) {
        sumaActual += porMinuto[i];
    }

    let mayorSuma = sumaActual;
    let mejorInicio = 0;

    // Deslizamos la ventana: retiramos el valor anterior
    // y agregamos el nuevo valor que entra.
    for (let i = k; i < porMinuto.length; i++) {
        sumaActual += porMinuto[i] - porMinuto[i - k];

        if (sumaActual > mayorSuma) {
            mayorSuma = sumaActual;
            mejorInicio = i - k + 1;
        }
    }

    // El arreglo comienza a las 06:00.
    const minutosDesdeInicio = mejorInicio;
    const hora = 6 + Math.floor(minutosDesdeInicio / 60);
    const minuto = minutosDesdeInicio % 60;

    const horaFormateada = String(hora).padStart(2, "0");
    const minutoFormateado = String(minuto).padStart(2, "0");

    return {
        inicio: `${horaFormateada}:${minutoFormateado}`,
        total: mayorSuma,
        indiceInicio: mejorInicio
    };
}

/**
 * Obtiene las k estaciones con mayor cantidad de validaciones.
 *
 * Utiliza Map para contar las apariciones y ordena las entradas
 * de mayor a menor frecuencia.
 *
 * @param {Array} validaciones - Registros del día.
 * @param {number} k - Cantidad de estaciones que se desean obtener.
 * @returns {Array<{estacion: number, cantidad: number}>}
 */
function estacionesMasUsadas(validaciones, k) {
    if (!Array.isArray(validaciones)) {
        throw new TypeError("Las validaciones deben ser un arreglo.");
    }

    if (!Number.isInteger(k) || k <= 0) {
        throw new RangeError("La cantidad de estaciones debe ser positiva.");
    }

    const frecuencias = new Map();

    for (const validacion of validaciones) {
        if (
            !validacion ||
            !Number.isInteger(validacion.estacion)
        ) {
            throw new TypeError("Cada validación debe contener un código de estación entero.");
        }

        const estacion = validacion.estacion;

        // Si la estación no existe, comienza en cero.
        const cantidadActual = frecuencias.get(estacion) || 0;

        frecuencias.set(estacion, cantidadActual + 1);
    }

    return [...frecuencias.entries()]
        .map(([estacion, cantidad]) => ({
            estacion,
            cantidad
        }))
        .sort((a, b) => {
            // En caso de empate, se prioriza el código menor.
            return b.cantidad - a.cantidad ||
                a.estacion - b.estacion;
        })
        .slice(0, k);
}

/**
 * Alternativa: obtiene las k estaciones más usadas sin ordenar
 * todas las estaciones.
 *
 * Mantiene una lista de máximo k elementos.
 *
 * Complejidad:
 * - Conteo: O(n) promedio.
 * - Selección sencilla: O(m * k), donde m es el número
 *   de estaciones diferentes.
 * - Espacio adicional: O(m + k).
 *
 * Para k pequeño y una cantidad reducida de estaciones,
 * esta alternativa evita ordenar todas las entradas.
 */
function estacionesMasUsadasSinOrdenar(validaciones, k) {
    if (!Array.isArray(validaciones)) {
        throw new TypeError("Las validaciones deben ser un arreglo.");
    }

    if (!Number.isInteger(k) || k <= 0) {
        throw new RangeError("La cantidad de estaciones debe ser positiva.");
    }

    const frecuencias = new Map();

    for (const validacion of validaciones) {
        if (
            !validacion ||
            !Number.isInteger(validacion.estacion)
        ) {
            throw new TypeError("Cada validación debe contener un código de estación entero.");
        }

        const estacion = validacion.estacion;

        frecuencias.set(
            estacion,
            (frecuencias.get(estacion) || 0) + 1
        );
    }

    const mejores = [];

    for (const [estacion, cantidad] of frecuencias.entries()) {
        const candidato = { estacion, cantidad };

        let posicion = mejores.findIndex(actual =>
            candidato.cantidad > actual.cantidad ||
            (
                candidato.cantidad === actual.cantidad &&
                candidato.estacion < actual.estacion
            )
        );

        if (posicion === -1) {
            posicion = mejores.length;
        }

        mejores.splice(posicion, 0, candidato);

        if (mejores.length > k) {
            mejores.pop();
        }
    }

    return mejores;
}

// ------------------------------------------------------
// DATOS DE PRUEBA
// ------------------------------------------------------

// Validaciones por minuto desde las 06:00 hasta las 06:19.
const porMinuto = [
    120, 135, 150, 180, 210,
    260, 310, 340, 330, 300,
    280, 250, 240, 260, 290,
    320, 350, 360, 310, 270
];

// Estaciones que pertenecen a la red Ruta Paisa.
const estacionesRed = [
    10, 20, 25, 27, 29,
    30, 35, 40, 45, 50,
    52, 54, 56, 58, 59,
    60, 65, 70, 80, 90
];

/**
 * Genera validaciones de ejemplo para simular un día de operación.
 *
 * Se utiliza una semilla para que los resultados sean reproducibles.
 */
function generarValidaciones(cantidad, estaciones, semilla = 12345) {
    if (!Number.isInteger(cantidad) || cantidad < 0) {
        throw new RangeError("La cantidad debe ser un entero no negativo.");
    }

    if (!Array.isArray(estaciones) || estaciones.length === 0) {
        throw new TypeError("Debe proporcionarse una lista de estaciones.");
    }

    const validaciones = [];
    let estado = semilla >>> 0;

    function aleatorio() {
        estado = (estado * 1664525 + 1013904223) >>> 0;
        return estado / 4294967296;
    }

    for (let i = 0; i < cantidad; i++) {
        const posicion = Math.floor(
            aleatorio() * estaciones.length
        );

        validaciones.push({
            tarjeta: `T-${100 + Math.floor(aleatorio() * 900)}`,
            estacion: estaciones[posicion],
            hora: "06:00",
            valor: 3000
        });
    }

    return validaciones;
}

// ------------------------------------------------------
// DEMOSTRACIÓN Y PRUEBAS
// ------------------------------------------------------

if (require.main === module) {
    console.log("========================================");
    console.log("MINIRETO 10 - ANÁLISIS DE DEMANDA");
    console.log("========================================\n");

    // 1. Ventana deslizante.
    console.log("1. ANÁLISIS DE HORA PICO");

    const resultadoPico = horaPico(porMinuto, 5);

    console.log(`Inicio de la ventana: ${resultadoPico.inicio}`);
    console.log(`Total de validaciones: ${resultadoPico.total}`);
    console.log(`Índice inicial: ${resultadoPico.indiceInicio}`);

    console.log(
        "Verificación:",
        resultadoPico.inicio === "06:14" &&
        resultadoPico.total === 1630
            ? "Correcto"
            : "Revisar resultado"
    );

    // 2. Generación de 50.000 validaciones.
    console.log("\n2. GENERACIÓN DE VALIDACIONES");

    const validaciones = generarValidaciones(
        50000,
        estacionesRed
    );

    console.log(`Validaciones generadas: ${validaciones.length}`);
    console.log(`Estaciones disponibles: ${estacionesRed.length}`);

    // 3. Conteo de estaciones.
    console.log("\n3. TRES ESTACIONES MÁS USADAS");

    const principales = estacionesMasUsadas(validaciones, 3);

    principales.forEach((registro, indice) => {
        console.log(
            `${indice + 1}. Estación ${registro.estacion}: ` +
            `${registro.cantidad} validaciones`
        );
    });

    // 4. Alternativa sin ordenar todas las entradas.
    console.log("\n4. ALTERNATIVA SIN ORDENAR TODAS LAS ESTACIONES");

    const principalesSinOrdenar =
        estacionesMasUsadasSinOrdenar(validaciones, 3);

    console.log(principalesSinOrdenar);

    console.log(
        "Coinciden los resultados:",
        JSON.stringify(principales) ===
        JSON.stringify(principalesSinOrdenar)
            ? "Correcto"
            : "Revisar"
    );

    // 5. Casos borde.
    console.log("\n5. PRUEBAS ADICIONALES");

    console.log(
        "Ventana de un minuto:",
        horaPico([10, 20, 30], 1)
    );

    console.log(
        "Ventana del arreglo completo:",
        horaPico([10, 20, 30], 3)
    );

    console.log(
        "Arreglo con una sola estación:",
        estacionesMasUsadas(
            [
                { estacion: 50 },
                { estacion: 50 },
                { estacion: 50 }
            ],
            3
        )
    );

    console.log("\n========================================");
    console.log("FIN DE LAS PRUEBAS");
    console.log("========================================");
}

module.exports = {
    horaPico,
    estacionesMasUsadas,
    estacionesMasUsadasSinOrdenar,
    generarValidaciones,
    porMinuto,
    estacionesRed
};
