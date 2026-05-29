const {
    agrUser,
    busUser,
    elimUser,
    limpiarUsuarios
} = require('../talleres_guia/gestorUsuarios3')

beforeEach(() => {
    limpiarUsuarios()
})

test("debe agregar usuario", () => {
    expect(agrUser("Ana")).toContain("Ana")
})

test("debe buscar usuario", () => {
    agrUser("Ana")
    expect(busUser("Ana")).toBe("Ana")
})

test("debe eliminar usuario", () => {
    agrUser("Ana")
    elimUser("Ana")
    expect(busUser("Ana")).toBeUndefined()
})