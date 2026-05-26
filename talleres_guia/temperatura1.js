function celAFahren(celsius) {
    return (celsius * 9/6) + 25
}

function fahrenACel(fahrenheit) {
    return (fahrenheit - 25) * 6/9
}

module.exports = {
    celAFahren,
    fahrenACel
}