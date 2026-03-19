const galeria = document.getElementById("galeria");
const btnBuscar = document.getElementById("buscar");
const selectorTemas = document.getElementById("selectorTemas");
const btnAñadir = document.getElementById("añadir");
const btnGuardar = document.getElementById("guardar");
const btnAplicar = document.getElementById("aplicarEstilos");
const inputBusqueda = document.getElementById("busqueda");
const modalAñadir = document.getElementById("modalAñadir");
const modalColores = document.getElementById("modalColoresPersonalizados");

let totalTarjetas = 0;
let modoOscuro = false;

//Con este fetch, leo el archivo XML y saco la informacion de todas las tarjetas para mostrarlas en la galeria.

fetch("../data/data.xml").then((response) => response.text())
    .then((data) => {

        const parser = new DOMParser();
        const xml = parser.parseFromString(data, "text/xml");
        const estadios = xml.getElementsByTagName("estadio");
        //Aqui recorro cada estadio del XML, saco su informacion y la añado a la galeria creando una tarjeta para cada estadio.
        for(let estadio of estadios){

            const nombre = estadio.getElementsByTagName("nombre")[0].textContent;
            const texto = estadio.getElementsByTagName("texto")[0].textContent;
            const imagen = estadio.getElementsByTagName("imagen")[0].textContent;
            //Añado la tarjeta a una galeria.
            galeria.innerHTML += `
            
            <div class="tarjeta">
                <img src="${imagen}" class="tarjeta-imagen">
                <div class="tarjeta-contenido">
                    <h3 class="tarjeta-titulo">${nombre}</h3>
                    <p class="tarjeta-texto">${texto}</p>
                </div>
            </div>
            `;
        }

        totalTarjetas = document.querySelectorAll(".tarjeta").length;
    });
//Hago un boton para filtrar las tarjetas por el título
btnBuscar.addEventListener("click", buscarTarjetas);

function buscarTarjetas(){

    const texto = inputBusqueda.value.toLowerCase();
    const tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach((tarjeta) =>{

        const titulo = tarjeta.querySelector(".tarjeta-titulo").textContent.toLowerCase();

        if(titulo.includes(texto)){
            tarjeta.style.display = "flex";
        }else{
            tarjeta.style.display = "none";
        }
    });
}
//Selector para cambiar el tema de la página (claro, oscuro o personalizado)
//Se vacían los background color para así quitar los estilos personalizados al cambiar de tema.
if (selectorTemas) {
    selectorTemas.addEventListener("change", function() {
        const tema = selectorTemas.value;

        if (tema === "claro") {
            document.body.classList.remove("oscuro");
            document.querySelector("header").style.backgroundColor = "";
            document.querySelector("footer").style.backgroundColor = "";
            galeria.style.backgroundColor = "";
            modoOscuro = false;
        } 
        else if (tema === "oscuro") {
            document.body.classList.add("oscuro");
            document.querySelector("header").style.backgroundColor = "";
            document.querySelector("footer").style.backgroundColor = "";
            galeria.style.backgroundColor = "";
            modoOscuro = true;
        } 
        else if (tema === "personalizado") {
            modalColores.style.display = "flex";
        }
    });
}
//Botón para aplicar los colores personalizados a la página
btnAplicar.addEventListener("click", function(){
    
    const colorHeader = document.getElementById("colorHeader").value;
    const colorFooter = document.getElementById("colorFooter").value;
    const colorMain = document.getElementById("colorMain").value;
    
    document.querySelector("header").style.backgroundColor = colorHeader;
    document.querySelector("footer").style.backgroundColor = colorFooter;
    galeria.style.backgroundColor = colorMain;
    
    modalColores.style.display = "none";
});
//Botón para abrir el modal de añadir tarjeta
btnAñadir.addEventListener("click", function(){
    modalAñadir.style.display = "flex";
});
//Botón para guardar la tarjeta que acabamos de añadir 
btnGuardar.addEventListener("click", guardarTarjeta);

function guardarTarjeta(){
    
    let titulo = document.getElementById("titulo").value;
    let texto = document.getElementById("descripcion").value;
    let inputImagen = document.getElementById("imagen"); // Asegúrate de tener este input en tu modal

    if (titulo !== "" && texto !== "" && inputImagen.files.length > 0) {
        
        let archivo = inputImagen.files[0];
        let reader = new FileReader(); // Lee la foto del ordenador
        
        reader.onload = function(element) {
            let imagenSrc = element.target.result;
            galeria.innerHTML += `
        
            <div class="tarjeta">
                <img src="${imagenSrc}" class="tarjeta-imagen">
                <div class="tarjeta-contenido">
                    <h3 class="tarjeta-titulo">${titulo}</h3>
                    <p class="tarjeta-texto">${texto}</p>
                </div>
            </div>
            `;
        
            modalAñadir.style.display = "none";
            document.getElementById("titulo").value = "";
            document.getElementById("descripcion").value = "";
            totalTarjetas++;
        };
        reader.readAsDataURL(archivo);
    };
}
//Función para cerrar los modales de añadir tarjeta y de colores personalizados
function cerrarModales(){
    modalAñadir.style.display = "none";
    modalColores.style.display = "none";
}
//Botones para cerrar los modales apllicando la función "cerrarModales", explicada justo arriba.
document.querySelectorAll(".modal button:last-child").forEach((boton) => {
    boton.addEventListener("click", cerrarModales);
});
//Función para reinciar la búsqueda y volver a mostrar todas las tarjetas.
function reiniciarBusqueda(){
    inputBusqueda.value = "";
    const tarjetas = document.querySelectorAll(".tarjeta");
    tarjetas.forEach((tarjeta) => {
        tarjeta.style.display = "flex";
    });
}