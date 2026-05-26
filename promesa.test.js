function obtenerDatos(){
    return Promise.resolve("datos recibidos");
}
test("debe retornar datos",async() =>{
    const datos=await obtenerDatos();
    expect(datos).toBe("datos recibidos");
});