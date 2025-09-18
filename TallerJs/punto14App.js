/*
14. Módulos de JS
Crea un archivo math.js con funciones sumar, restar.
En otro archivo app.js, importa esas funciones y pruébalas.

*/
import {sumar} from './punto14Math.js';
import {restar} from './punto14Math.js';
let A = 10;
let B = 1;
let Suma = sumar(A, B);
let Resta = restar(A, B);
console.log(`la suma entre ${A} y ${B} es ${Suma}\nla resta entre  ${A} y ${B} es ${Resta}`)