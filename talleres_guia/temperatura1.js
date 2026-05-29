function celAFahren(celsius) {
    return (celsius * 9 / 5) + 32
}

function fahrenACel(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9
}

module.exports = {
    celAFahren,
    fahrenACel
}