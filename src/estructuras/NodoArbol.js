
class NodoArbol {
    constructor(valor) {
        this.valor = valor;
        this.hijos = [];
    }

    // Agrega un nodo hijo a la colección de descendientes.
    agregarHijo(nodo) {
        this.hijos.push(nodo);
    }
}

module.exports = NodoArbol;
