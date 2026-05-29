const {
    celAFahren,
    fahrenACel
} = require('../talleres_guia/temperatura1')

test("debe convertir Celsius a Fahrenheit", () => {
    expect(celAFahren(0)).toBe(32)
    expect(celAFahren(100)).toBe(212)
})

test("debe convertir Fahrenheit a Celsius", () => {
    expect(fahrenACel(32)).toBe(0)
    expect(fahrenACel(212)).toBe(100)
})