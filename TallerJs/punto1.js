/*1. Tipos de variables y scope
Explica y demuestra con código cómo se comportan var, let y const en diferentes bloques { }.

var => Hosting => Es global, poco utilizada en la actualidad 
var = se puede reasignar fuera del bloque 
Scope Let => Se usa para variables cuyo valor pueden cambiar a lo largo del código
Scope Const => Valor "Constante" no cambia */

//Ejemplo  Var se puede reasignar y su valor cambia fuera del bloque
var nombre = "Sonia"
if(true) {
var nombre = "Maria";
console.log(nombre);
}
console.log(nombre);

//Ejemplo Let

if(true){
let mensaje = "Hola binevenido al curso"
console.log(mensaje)
}
let mensaje ="De programación" //se puede reasignar la misma variable fuera del bloque 
console.log(mensaje)

//Ejemplo Const
const PI= 3.14159
console.log(PI)
//const PI =346854 NO SE PUEDE VOLVER A DECLARAR LA MISMA CONSTANTE
