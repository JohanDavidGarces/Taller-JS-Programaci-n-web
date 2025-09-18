/* 11. Async/Await
Reescribe el ejercicio anterior con async/await y manejo de errores usando try/catch.
  */ 

const producto=[
    {id: 20, nombre: "Camisa"}, 
    {id: 10, nombre: "pantalon"},
    {id: 15, nombre: "Tenis"}
];


function getproducto(id){
    return new Promise((resolve, reject) => { 
        const encontrado= producto.find(p => p.id===id);       

        if(encontrado){
            resolve (encontrado);
        }else {
            reject(`Producto con id ${id} no disponible`);
        }
    })
}

// getproducto(20)
// .then((producto) =>console.log(producto, "Disponible"))
// .catch(err => console.error(err));

async function mostrarProducto(id){
 try{
    const producto= await getproducto(id);
    console.log("Producto encontrado:", producto);
 }  catch(error){
    console.error("Error:", error);
 } 
}
mostrarProducto(20);
mostrarProducto(80);
