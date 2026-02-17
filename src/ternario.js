// Función que utiliza un operador ternario para determinar el estado de un usuario sucio
function estadoUsuario(activo) {
    if (activo==true) {
        return "El usuario está activo";
    } else {
        return "El usuario está inactivo";
    }
}

function EstadoUsuarios(EstaActivo) {
    return EstaActivo ? "El usuario está activo" : "El usuario está inactivo";
}


const EstadoUsuarioTernario = (EstaActivo) => EstaActivo ? "El usuario está activo" : "El usuario está inactivo";

console.log(EstadoUsuarioTernario(true));
