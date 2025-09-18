    /*8. Buscar en arrays
Dado un arreglo de usuarios con id, encuentra al usuario con id 2 usando .find().
Si no existe, devuelve un objeto vacío {}.*/
let Usuarios = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Luis' },
  //{ id: 4, nombre: 'Luis' },
  { id: 3, nombre: 'Sofía' }
];

let usuarioEncontrado = Usuarios.find(Usuario => Usuario.id === 2);

let resultado = usuarioEncontrado == null? "No se encontró":usuarioEncontrado;

console.log(resultado);