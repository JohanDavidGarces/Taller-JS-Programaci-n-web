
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

getproducto(20)
.then((producto) =>console.log(producto, "Disponible"))
.catch(err => console.error(err));


