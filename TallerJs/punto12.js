/*
12. Simulación de API
Crea un arreglo posts. Implementa funciones con promesas que simulen:
•	Obtener todos los posts.
•	Obtener un post por id.
•	Agregar un nuevo post.

*/

const posts = [
  { id: 1, titulo: 'Primer Post', contenido: 'El marcianito verde es una bebida genial.' },
  { id: 2, titulo: 'Segundo Post', contenido: 'Supieron lo que hacia el marcianito verde? es una locura.' },
  { id: 3, titulo: 'Tercer Post', contenido: 'No seria bueno seguir comprando eso, eso te mata viejo...' },
];

/* -------------------------------------------------------------
 Función para simular la obtención de todos los posts
 ---------------------------------------------------------------
*/
function getPosts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(posts);
    }, 1000);
  });
}

/* -------------------------------------------------------------
 Función para simular la obtención de un post por su id
 ---------------------------------------------------------------
*/
function getPostById(id) {
  return new Promise((resolve, reject) => {
    
    setTimeout(() => {
      const post = posts.find(p => p.id === id);
      if (post) {
        resolve(post);
      } else {
        reject(`Error: No se encontró el post con id ${id}`);
      }
    }, 1000);
  });
}

/* -------------------------------------------------------------
 Función para simular la adición de un nuevo post
 ---------------------------------------------------------------
*/
 function addPost(newPost) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      newPost.id = posts.length + 1;
      posts.push(newPost);
      resolve(newPost);
    }, 2000);
  });
}

/* -------------------------------------------------------------
 Uso de las funciones 
 ---------------------------------------------------------------
*/
 async function runApiSimulation() {
  try {
    console.log('Obteniendo todos los posts...');
    let allPosts = await getPosts();
    console.log('Posts obtenidos:', allPosts);
    console.log('---');

    console.log('Obteniendo el post con id 2...');
    let postById = await getPostById(2);
    console.log('Post encontrado:', postById);
    console.log('---');

    console.log('Agregando un nuevo post...');
    let newPost = { titulo: 'Cuarto Post', contenido: 'Ahora todo es el Marcianito verde' };
    let addedPost = await addPost(newPost);
    console.log('Post agregado:', addedPost);
    console.log('---');

    console.log('Obteniendo todos los posts nuevamente para ver el nuevo post...');
    let updatedPosts = await getPosts();
    console.log('Posts actualizados:', updatedPosts);



  } catch (error) {
    console.error(error);
  }
}


runApiSimulation();