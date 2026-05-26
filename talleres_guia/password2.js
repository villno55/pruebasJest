function longMin(password) {
    return password.length >= 8
}

function tieneMayus(password) {
    return /[A-Z]/.test(password)
}

function tieneNum(password) {
    return /[0-9]/.test(password)
}

module.exports = {
    longMin,
    tieneMayus,
    tieneNum
}