let usuarios = []

function agrUser(nombre) {
    usuarios.push(nombre)
    return usuarios
}

function busUser(nombre) {
    return usuarios.find(u => u === nombre)
}

function elimUser(nombre) {
    usuarios = usuarios.filter(u => u !== nombre)
    return usuarios
}

function limpiarUsuarios() {
    usuarios = []
}

module.exports = {
    agrUser,
    busUser,
    elimUser,
    limpiarUsuarios
}