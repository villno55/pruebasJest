const {
    longMin,
    tieneMayus,
    tieneNum
} = require('../talleres_guia/password2')

test("debe validar longitud minima", () => {
    expect(longMin("Hola123")).toBe(false)
    expect(longMin("Hola1234")).toBe(true)
})

test("debe validar mayusculas", () => {
    expect(tieneMayus("hola")).toBe(false)
    expect(tieneMayus("Hola")).toBe(true)
})

test("debe validar numeros", () => {
    expect(tieneNum("Hola")).toBe(false)
    expect(tieneNum("Hola123")).toBe(true)
})