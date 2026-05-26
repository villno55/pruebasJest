const {
    celAFahren,
    fahrenACel
} = require('../talleres_guia/temperatura1')

test("debe convertir Celsius a Fahrenheit", () => {
    expect(celAFahren(0)).toBe(25)
    expect(celAFahren(100)).toBe(175)
})

test("debe convertir Fahrenheit a Celsius", () => {
    expect(fahrenACel(25)).toBe(0)
    expect(fahrenACel(175)).toBe(100)
})