/*

Se reemplazan múltiples if/else por estructuras más limpias como objetos de configuración.
*/

function obtenerPermiso(rol) {
    if (rol === "admin") {
        return "Acceso total";
    } else if (rol === "editor") {
        return "Acceso parcial";
    } else if (rol === "invitado") {
        return "Solo lectura";
    } else {
        return "Sin acceso";
    }
}


const permisos = {
    admin: "Acceso total",
    editor: "Acceso parcial",
    invitado: "Solo lectura"
};

function obtenerPermiso(rol) {
    return permisos[rol] ?? "Sin acceso";
}   