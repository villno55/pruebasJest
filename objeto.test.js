function crearUsuario(){
    return {
        nombre:"lir",
        edad:20
    };
}

test ("validar creacion de objeto usuario",()=>{
    expect(crearUsuario()).toEqual({
        nombre:"lir",
        edad:20
    });
    expect(crearUsuario).not.toBeNull
});