const {
    agrUser,
    busUser,
    elimUser
} = require('../talleres_guia/gestorUsuarios3')

test("debe agregar usuario", () => {
    expect(agrUser("Ana")).toContain("Ana")
})

test("debe buscar usuario", () => {
    expect(busUser("Ana")).toBe("Ana")
})

test("debe eliminar usuario", () => {
    elimUser("Ana")
    expect(busUser("Ana")).toBeUndefined()
})