/*
Se sustituyen condicionales repetitivos por objetos que funcionan como tablas de decisión.
*/
function obtenerPrecio(tipo) {
    if (tipo === "basico") return 10;
    if (tipo === "premium") return 20;
    if (tipo === "vip") return 30;
}

const tablaprecios={
basico: 10,
premium: 20,
vip: 30

}

function obtenerPrecio(tipo) {
    return tablaprecios[tipo] ?? 0; // Devuelve 0 si el tipo no existe
}