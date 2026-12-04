
const Grafo = require("./Grafo");
const { estaciones } = require("./ArbolBusqueda");

// Índice que permite traducir códigos a nombres.
const nombresEstaciones = new Map(
    estaciones.map(({ codigo, estacion }) => [codigo, estacion])
);

// Construcción del grafo.
const red = new Grafo();

// Primero se registran todas las estaciones.
estaciones.forEach(({ codigo }) => {
    red.agregarEstacion(codigo);
});

// Líneas de transporte en orden.
const lineas = {
    A: [10, 20, 30, 35, 40, 45, 50, 60, 65, 70, 80, 90],
    B: [50, 52, 54, 56, 58, 59],
    K: [30, 25, 27, 29],
    T: [40, 56, 65]
};

// Cada par de estaciones consecutivas forma una conexión.
for (const estacionesLinea of Object.values(lineas)) {
    for (let i = 0; i < estacionesLinea.length - 1; i++) {
        red.conectar(estacionesLinea[i], estacionesLinea[i + 1]);
    }
}

console.log("\n========================================");
console.log("       RED DE TRANSPORTE RUTA PAISA");
console.log("========================================");

// 1. Número de estaciones.
console.log("\n===== RESUMEN DE LA RED =====");
console.log(`Cantidad de estaciones (V): ${red.cantidadEstaciones()}`);
console.log(`Cantidad de conexiones (E): ${red.cantidadConexiones()}`);

// 2. Mostrar las líneas utilizadas.
console.log("\n===== LÍNEAS DE TRANSPORTE =====");

for (const [nombreLinea, codigos] of Object.entries(lineas)) {
    const nombres = codigos.map((codigo) => {
        return nombresEstaciones.get(codigo);
    });

    console.log(`${nombreLinea}: ${nombres.join(" -> ")}`);
}

// 3. Mostrar la lista de adyacencia.
console.log("\n===== LISTA DE ADYACENCIA =====");

const codigosOrdenados = [...red.listaAdyacencia.keys()].sort(
    (a, b) => a - b
);

for (const codigo of codigosOrdenados) {
    const nombre = nombresEstaciones.get(codigo);

    const vecinos = red.vecinos(codigo).map((vecino) => {
        return `${nombresEstaciones.get(vecino)} (${vecino})`;
    });

    console.log(
        `${nombre} (${codigo}) [grado ${red.grado(codigo)}]: ` +
        `${vecinos.join(", ")}`
    );
}

// 4. Identificar estaciones de transbordo.
console.log("\n===== ESTACIONES DE TRANSBORDO =====");

const transbordos = codigosOrdenados.filter((codigo) => {
    return red.grado(codigo) > 2;
});

transbordos.forEach((codigo) => {
    console.log(
        `${nombresEstaciones.get(codigo)} (${codigo}): ` +
        `grado ${red.grado(codigo)}`
    );
});

// 5. Consultar vecinos de una estación.
console.log("\n===== CONSULTA DE VECINOS =====");

const codigoConsulta = 40;

console.log(
    `Vecinos de ${nombresEstaciones.get(codigoConsulta)}:`
);

red.vecinos(codigoConsulta).forEach((codigo) => {
    console.log(
        `- ${nombresEstaciones.get(codigo)} (${codigo})`
    );
});

// 6. Verificar la relación entre vértices y aristas.
console.log("\n===== PROPIEDADES DEL GRAFO =====");

let sumaGrados = 0;

for (const codigo of codigosOrdenados) {
    sumaGrados += red.grado(codigo);
}

console.log(`Suma de los grados: ${sumaGrados}`);
console.log(`Conexiones calculadas (suma / 2): ${sumaGrados / 2}`);
console.log(`Conexiones registradas: ${red.cantidadConexiones()}`);

console.log("\n===== FIN DEL REPORTE =====");

module.exports = { red, lineas, nombresEstaciones };
