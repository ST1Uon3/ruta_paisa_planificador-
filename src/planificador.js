// MiniReto 11: modo de diagnóstico de mantenimiento.
if (process.argv.includes("--mantenimiento")) {
    require("./mantenimiento")();
    process.exit(0);
}

const Grafo = require("./Grafo");
const {
    ArbolBusqueda,
    estaciones
} = require("./ArbolBusqueda");

// =====================================================
// 1. NORMALIZACIÓN DEL ÍNDICE DE ESTACIONES
// =====================================================

// El índice puede exportar estaciones como pares [codigo, nombre]
// o como objetos. Esta función unifica ambas representaciones.
function normalizarEstacion(registro) {
    if (Array.isArray(registro)) {
        return {
            codigo: registro[0],
            nombre: registro[1]
        };
    }

    return {
        codigo: registro.codigo,
        nombre: registro.estacion ?? registro.nombre
    };
}

const registros = estaciones.map(normalizarEstacion);

// Crear el árbol binario de búsqueda.
const indice = new ArbolBusqueda();

for (const estacion of registros) {
    indice.insertar(estacion.codigo, estacion.nombre);
}

// =====================================================
// 2. CONSTRUCCIÓN DE LA RED
// =====================================================

const red = new Grafo();

const nombresEstaciones = new Map(
    registros.map(({ codigo, nombre }) => [codigo, nombre])
);

const lineas = {
    A: [10, 20, 30, 35, 40, 45, 50, 60, 65, 70, 80, 90],
    B: [50, 52, 54, 56, 58, 59],
    K: [30, 25, 27, 29],
    T: [40, 56, 65]
};

// Registrar los vértices.
for (const codigo of nombresEstaciones.keys()) {
    red.agregarEstacion(codigo);
}

// Registrar conexiones y sus líneas.
for (const [nombreLinea, estacionesLinea] of Object.entries(lineas)) {
    for (let i = 0; i < estacionesLinea.length - 1; i++) {
        const origen = estacionesLinea[i];
        const destino = estacionesLinea[i + 1];

        red.conectar(origen, destino, nombreLinea);
    }
}

// =====================================================
// 3. FUNCIONES DE PRESENTACIÓN
// =====================================================

function nombreEstacion(codigo) {
    return nombresEstaciones.get(codigo) ?? `Estación ${codigo}`;
}

function mostrarCodigo(codigo) {
    return `${nombreEstacion(codigo)} (${codigo})`;
}

function mostrarRuta(ruta) {
    return ruta.map(mostrarCodigo).join(" → ");
}

// Selecciona una línea por tramo procurando conservar la línea
// anterior cuando una conexión pertenece a varias líneas.
function asignarLineas(ruta) {
    const tramos = [];
    let lineaActual = null;

    for (let i = 0; i < ruta.length - 1; i++) {
        const origen = ruta[i];
        const destino = ruta[i + 1];

        const lineasDisponibles = red.obtenerLineas(origen, destino);

        if (lineasDisponibles.length === 0) {
            throw new Error(
                `La conexión ${origen}-${destino} no tiene una línea registrada.`
            );
        }

        const lineaElegida = lineaActual &&
            lineasDisponibles.includes(lineaActual)
            ? lineaActual
            : lineasDisponibles[0];

        tramos.push({
            origen,
            destino,
            linea: lineaElegida
        });

        lineaActual = lineaElegida;
    }

    return tramos;
}

function mostrarTransbordos(tramos) {
    const transbordos = [];

    for (let i = 1; i < tramos.length; i++) {
        const lineaAnterior = tramos[i - 1].linea;
        const lineaNueva = tramos[i].linea;

        if (lineaAnterior !== lineaNueva) {
            transbordos.push({
                estacion: tramos[i].origen,
                desde: lineaAnterior,
                hacia: lineaNueva
            });
        }
    }

    if (transbordos.length === 0) {
        console.log("Transbordos: ninguno.");
        return;
    }

    console.log(`Transbordos: ${transbordos.length}`);

    for (const transbordo of transbordos) {
        console.log(
            `  - En ${mostrarCodigo(transbordo.estacion)}: ` +
            `línea ${transbordo.desde} → línea ${transbordo.hacia}`
        );
    }
}

// =====================================================
// 4. ARGUMENTOS DE LA TERMINAL
// =====================================================

const argumentos = process.argv.slice(2);
const posicionCierres = argumentos.indexOf("--cerradas");

const argumentosRuta = posicionCierres === -1
    ? argumentos
    : argumentos.slice(0, posicionCierres);

const origenTexto = argumentosRuta[0];
const destinoTexto = argumentosRuta[1];

if (
    argumentosRuta.length !== 2 ||
    origenTexto === undefined ||
    destinoTexto === undefined ||
    !/^\d+$/.test(origenTexto) ||
    !/^\d+$/.test(destinoTexto)
) {
    console.log("Uso:");
    console.log("  node src/planificador.js <origen> <destino>");
    console.log("  node src/planificador.js <origen> <destino> --cerradas <codigo...>");
    console.log("");
    console.log("Ejemplos:");
    console.log("  node src/planificador.js 10 59");
    console.log("  node src/planificador.js 29 70 --cerradas 56");
    process.exitCode = 1;
} else {
    const origen = Number(origenTexto);
    const destino = Number(destinoTexto);

    // =================================================
    // 5. VALIDACIÓN CON EL ÁRBOL BINARIO DE BÚSQUEDA
    // =================================================

    const resultadoOrigen = indice.buscar(origen);
    const resultadoDestino = indice.buscar(destino);

    if (resultadoOrigen === null) {
        console.log(`Error: no existe una estación con el código ${origen}.`);
        process.exitCode = 1;
    } else if (resultadoDestino === null) {
        console.log(`Error: no existe una estación con el código ${destino}.`);
        process.exitCode = 1;
    } else {
        // =================================================
        // 6. PROCESAMIENTO DE ESTACIONES CERRADAS
        // =================================================

        const codigosCerrados = [];

        if (posicionCierres !== -1) {
            const argumentosCierre = argumentos.slice(posicionCierres + 1);

            for (const argumento of argumentosCierre) {
                if (argumento.startsWith("--")) {
                    continue;
                }

                for (const valor of argumento.split(",")) {
                    if (/^\d+$/.test(valor)) {
                        codigosCerrados.push(Number(valor));
                    } else if (valor !== "") {
                        console.log(
                            `Aviso: se ignoró el código de cierre inválido "${valor}".`
                        );
                    }
                }
            }
        }

        const cerradas = new Set();

        for (const codigo of codigosCerrados) {
            if (indice.buscar(codigo) === null) {
                console.log(
                    `Aviso: no se puede cerrar el código ${codigo}; ` +
                    "no pertenece al índice de estaciones."
                );
            } else {
                cerradas.add(codigo);
            }
        }

        // =================================================
        // 7. CÁLCULO Y PRESENTACIÓN DEL VIAJE
        // =================================================

        console.log("\n========================================");
        console.log("       PLANIFICADOR RUTA PAISA v0.2");
        console.log("========================================");

        console.log(`Origen:  ${mostrarCodigo(origen)}`);
        console.log(`Destino: ${mostrarCodigo(destino)}`);

        if (cerradas.size > 0) {
            console.log(
                "Estaciones cerradas: " +
                [...cerradas].map(mostrarCodigo).join(", ")
            );
        }

        if (cerradas.has(origen) || cerradas.has(destino)) {
            console.log("\nNo es posible realizar el viaje.");
            console.log("El origen o el destino está cerrado.");
        } else {
            const ruta = red.rutaMasCorta(origen, destino, cerradas);

            if (ruta === null) {
                console.log("\nNo existe una ruta disponible entre estas estaciones.");
                console.log("Las conexiones disponibles no permiten completar el viaje.");
            } else {
                console.log("\nRuta recomendada:");
                console.log(mostrarRuta(ruta));

                console.log(
                    `\nTotal de paradas: ${ruta.length - 1}`
                );

                if (ruta.length === 1) {
                    console.log("No necesitas desplazarte: ya estás en tu destino.");
                } else {
                    const tramos = asignarLineas(ruta);

                    console.log("\nLíneas por tramo:");

                    for (const tramo of tramos) {
                        console.log(
                            `  ${nombreEstacion(tramo.origen)} → ` +
                            `${nombreEstacion(tramo.destino)}: ` +
                            `línea ${tramo.linea}`
                        );
                    }

                    console.log("");
                    mostrarTransbordos(tramos);
                }
            }
        }
    }
}