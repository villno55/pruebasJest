const {sumar,dividir} = require("./matematicas")


test("debe sumar dos numeros ",()=>{
    let x=4
    let y=5
    expect(sumar(x,y)).toBe(9)
    expect(sumar(x,y)).toBeGreaterThan(8)
})

test("debe generar un error ",()=>{
    expect(()=>dividir(10,0)).toThrow();
});