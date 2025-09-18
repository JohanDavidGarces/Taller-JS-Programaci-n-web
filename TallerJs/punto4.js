/*4. Desestructuración de objetos y arreglos
Dado el objeto:
const curso = {
  titulo: "JavaScript",
  duracion: 40,
  temas: ["Funciones", "Objetos", "Asincronía"]
};
Obtén con desestructuración: titulo, duracion y el primer tema.
*/
const curso = {
  titulo: "JavaScript",
  duracion: 40,
  temas: ["Funciones", "Objetos", "Asincronía"]
};


const [Titulo, Duracion, Tema1] = [curso.titulo, curso.duracion, curso.temas[0]];
console.log(`${Titulo}, ${Duracion}, ${Tema1}`)