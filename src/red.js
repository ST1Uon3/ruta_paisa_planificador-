
const NodoArbol = require("./NodoArbol");

// Construye un nodo de estación con su código.
function crearEstacion(nombre, codigo) {
    return new NodoArbol(`${nombre} (${codigo})`);
}

// Raíz de la red.
const raiz = new NodoArbol("Red Ruta Paisa");

// Líneas principales.
const lineaA = new NodoArbol("Línea A");
const lineaB = new NodoArbol("Línea B");
const lineaK = new NodoArbol("Línea K");

raiz.agregarHijo(lineaA);
raiz.agregarHijo(lineaB);
raiz.agregarHijo(lineaK);

// Estaciones de la línea A.
const estacionesA = [
    ["Niquía", 10],
    ["Bello", 20],
    ["Caribe", 30],
    ["Universidad", 35],
    ["Hospital", 40],
    ["Parque Berrío", 45],
    ["San Antonio", 50],
    ["Exposiciones", 60],
    ["Industriales", 65],
    ["Poblado", 70],
    ["Itagüí", 80],
    ["La Estrella", 90]
];

estacionesA.forEach(([nombre, codigo]) => {
    const estacion = crearEstacion(nombre, codigo);

    // Los servicios se asignan a esta aparición de San Antonio.
    if (nombre === "San Antonio") {
        estacion.agregarHijo(new NodoArbol("Bicicletas públicas"));
        estacion.agregarHijo(new NodoArbol("Ascensor"));
    }

    // Poblado cuenta con servicio de parqueadero.
    if (nombre === "Poblado") {
        estacion.agregarHijo(new NodoArbol("Parqueadero"));
    }

    lineaA.agregarHijo(estacion);
});

// Estaciones de la línea B.
const estacionesB = [
    ["San Antonio", 50],
    ["Cisneros", 52],
    ["Suramericana", 54],
    ["Estadio", 56],
    ["Floresta", 58],
    ["San Javier", 59]
];

estacionesB.forEach(([nombre, codigo]) => {
    lineaB.agregarHijo(crearEstacion(nombre, codigo));
});

// Estaciones de la línea K.
const estacionesK = [
    ["Caribe", 30],
    ["Acevedo", 25],
    ["Andalucía", 27],
    ["Santo Domingo", 29]
];

estacionesK.forEach(([nombre, codigo]) => {
    lineaK.agregarHijo(crearEstacion(nombre, codigo));
});

// Imprime el árbol con sangría según el nivel.
function imprimirArbol(nodo, nivel = 0) {
    const sangria = "  ".repeat(nivel);
    console.log(`${sangria}- ${nodo.valor}`);

    nodo.hijos.forEach(hijo => {
        imprimirArbol(hijo, nivel + 1);
    });
}

// Cuenta el nodo actual y todos sus descendientes.
function contarNodos(nodo) {
    let total = 1;

    nodo.hijos.forEach(hijo => {
        total += contarNodos(hijo);
    });

    return total;
}

// Cuenta los nodos que no tienen hijos.
function contarHojas(nodo) {
    if (nodo.hijos.length === 0) {
        return 1;
    }

    let total = 0;

    nodo.hijos.forEach(hijo => {
        total += contarHojas(hijo);
    });

    return total;
}

// Calcula la altura medida en aristas.
// Una hoja tiene altura 0.
function altura(nodo) {
    if (nodo.hijos.length === 0) {
        return 0;
    }

    let mayorAltura = 0;

    nodo.hijos.forEach(hijo => {
        const alturaHijo = altura(hijo);

        if (alturaHijo > mayorAltura) {
            mayorAltura = alturaHijo;
        }
    });

    return mayorAltura + 1;
}

// Ejecuta la demostración.
console.log("===== RED RUTA PAISA =====");
imprimirArbol(raiz);

console.log("\n===== RESUMEN DEL ÁRBOL =====");
console.log(`Total de nodos: ${contarNodos(raiz)}`);
console.log(`Total de hojas: ${contarHojas(raiz)}`);
console.log(`Altura en aristas: ${altura(raiz)}`);
console.log(`Niveles desde la raíz: ${altura(raiz) + 1}`);

module.exports = {
    raiz,
    imprimirArbol,
    contarNodos,
    contarHojas,
    altura
};
