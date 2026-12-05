const {
    consultarRuta,
    listarEstaciones,
    consultarRango,
    analizarEstacionesCriticas,
    validarMantenimiento,
    mostrarCodigo
} = require("./dominio/planificador");

function mostrarAyuda() {
    console.log("========================================");
    console.log("       RUTA PAISA v1.0");
    console.log("========================================");
    console.log("\nFUNCIONALIDADES:");
    console.log("1. Consultar ruta: node src/planificador.js 10 59");
    console.log("2. Consultar ruta con cierres: node src/planificador.js 29 70 --cerradas 56");
    console.log("3. Listar estaciones: node src/planificador.js --listar");
    console.log("4. Consultar rango: node src/planificador.js --rango 10 30");
    console.log("5. Estaciones críticas: node src/planificador.js --criticas");
    console.log("6. Mantenimiento: node src/planificador.js --mantenimiento");
}

function ejecutarRuta(argumentos) {
    const posicionCierres = argumentos.indexOf("--cerradas");

    const argumentosRuta = posicionCierres === -1
        ? argumentos
        : argumentos.slice(0, posicionCierres);

    if (
        argumentosRuta.length !== 2 ||
        !argumentosRuta.every(valor => /^\d+$/.test(valor))
    ) {
        console.log("Uso: node src/planificador.js <origen> <destino>");
        process.exitCode = 1;
        return;
    }

    const origen = Number(argumentosRuta[0]);
    const destino = Number(argumentosRuta[1]);
    const cerradas = new Set();

    if (posicionCierres !== -1) {
        const valores = argumentos.slice(posicionCierres + 1);

        for (const valor of valores) {
            for (const codigoTexto of valor.split(",")) {
                if (!/^\d+$/.test(codigoTexto)) {
                    console.log(`Código de cierre inválido: ${codigoTexto}`);
                    process.exitCode = 1;
                    return;
                }

                const codigo = Number(codigoTexto);

                if (!consultarRuta(codigo, codigo).disponible) {
                    console.log(`No existe la estación ${codigo}.`);
                    process.exitCode = 1;
                    return;
                }

                cerradas.add(codigo);
            }
        }
    }

    const resultado = consultarRuta(origen, destino, cerradas);

    console.log("\n=== CONSULTA DE RUTA ===");
    console.log(`Origen: ${mostrarCodigo(origen)}`);
    console.log(`Destino: ${mostrarCodigo(destino)}`);

    if (!resultado.disponible) {
        console.log(`No se pudo completar el viaje: ${resultado.motivo}`);
        return;
    }

    console.log("\nRuta recomendada:");
    console.log(resultado.ruta.map(mostrarCodigo).join(" -> "));
    console.log(`Total de conexiones: ${resultado.paradas}`);

    console.log("\nLíneas por tramo:");

    resultado.tramos.forEach(tramo => {
        console.log(
            `${mostrarCodigo(tramo.origen)} -> ` +
            `${mostrarCodigo(tramo.destino)}: línea ${tramo.linea}`
        );
    });

    console.log(`\nTransbordos: ${resultado.transbordos.length}`);

    resultado.transbordos.forEach(transbordo => {
        console.log(
            `${mostrarCodigo(transbordo.estacion)}: ` +
            `${transbordo.desde} -> ${transbordo.hacia}`
        );
    });
}

function ejecutarListado() {
    console.log("\n=== ESTACIONES ORDENADAS ===");

    listarEstaciones().forEach(({ codigo, estacion }) => {
        console.log(`${codigo} - ${estacion}`);
    });
}

function ejecutarRango(argumentos) {
    if (
        argumentos.length !== 3 ||
        !/^\d+$/.test(argumentos[1]) ||
        !/^\d+$/.test(argumentos[2])
    ) {
        console.log("Uso: node src/planificador.js --rango <desde> <hasta>");
        process.exitCode = 1;
        return;
    }

    const resultados = consultarRango(
        Number(argumentos[1]),
        Number(argumentos[2])
    );

    console.log("\n=== RESULTADOS DEL RANGO ===");

    if (resultados.length === 0) {
        console.log("No se encontraron estaciones.");
        return;
    }

    resultados.forEach(({ codigo, estacion }) => {
        console.log(`${codigo} - ${estacion}`);
    });
}

function ejecutarCriticas() {
    console.log("\n=== ESTACIONES CRÍTICAS ===");

    const criticas = analizarEstacionesCriticas();

    criticas.forEach(estacion => {
        console.log(
            `${estacion.codigo} - ${estacion.estacion}: ` +
            `${estacion.componentes} componentes`
        );
    });

    console.log(`Total: ${criticas.length}`);
}

function ejecutarMantenimiento() {
    console.log("\n=== VALIDACIÓN DEL MANTENIMIENTO ===");

    const resultado = validarMantenimiento();

    console.log("\nPlan original:");

    if (resultado.diagnosticoOriginal.hayCiclo) {
        console.log(resultado.diagnosticoOriginal.ciclo.join(" -> "));
    }

    console.log("\nPlan corregido:");

    if (resultado.diagnosticoCorregido.hayCiclo) {
        console.log("FALLA: el plan corregido contiene ciclos.");
        process.exitCode = 1;
        return;
    }

    resultado.orden.forEach((tarea, indice) => {
        console.log(`${indice + 1}. ${tarea}`);
    });

    console.log(
        resultado.ordenValido ? "\nVerificación: OK" : "\nVerificación: FALLA"
    );

    if (!resultado.ordenValido) {
        process.exitCode = 1;
    }
}

function main() {
    const argumentos = process.argv.slice(2);

    if (argumentos.length === 0) {
        mostrarAyuda();
    } else if (argumentos[0] === "--listar") {
        ejecutarListado();
    } else if (argumentos[0] === "--rango") {
        ejecutarRango(argumentos);
    } else if (argumentos[0] === "--criticas") {
        ejecutarCriticas();
    } else if (argumentos[0] === "--mantenimiento") {
        ejecutarMantenimiento();
    } else {
        ejecutarRuta(argumentos);
    }
}

if (require.main === module) {
    main();
}