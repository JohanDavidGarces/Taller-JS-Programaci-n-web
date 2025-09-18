/*2. Template strings
Crea una función que reciba un objeto usuario con nombre y rol, y retorne:
El usuario Ana tiene el rol de administrador. usando template literals.*/

let persona = {
    Nombre: "Ana",
    Rol: "administrador",
}
function Saludo(Nombre, Rol){

    return `El usuario ${Nombre} Tiene el rol de ${Rol}`
}
console.log(Saludo(persona.Nombre, persona.Rol));