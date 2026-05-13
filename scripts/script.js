const galeria = document.getElementById("galeria");
const filaTarjetas = document.getElementById("filaTarjetas");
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

// Con este fetch, leo el archivo XML y saco la informacion de todas las tarjetas para mostrarlas en la galeria.
fetch("data/data.xml").then((response) => response.text())
    .then((data) => {
        const parser = new DOMParser();
        const xml = parser.parseFromString(data, "text/xml");
        const estadios = xml.getElementsByTagName("estadio");
        
        for(let estadio of estadios){
            const nombre = estadio.getElementsByTagName("nombre")[0].textContent;
            const texto = estadio.getElementsByTagName("texto")[0].textContent;
            const imagen = estadio.getElementsByTagName("imagen")[0].textContent;
            
            // Añado "col" para el grid de Bootstrap, pero mantengo tu estructura
            filaTarjetas.innerHTML += `
                <div class="col">
                    <div class="tarjeta">
                        <img src="${imagen}" class="tarjeta-imagen">
                        <div class="tarjeta-contenido">
                            <h3 class="tarjeta-titulo">${nombre}</h3>
                            <p class="tarjeta-texto">${texto}</p>
                        </div>
                    </div>
                </div>
            `;
        }
        totalTarjetas = document.querySelectorAll(".tarjeta").length;
    })
    .catch(error => {
        console.error("Error cargando el XML:", error);
        filaTarjetas.innerHTML = '<p style="color:red">Error al cargar los estadios. Revisa la ruta del XML.</p>';
    });

// Búsqueda
btnBuscar.addEventListener("click", buscarTarjetas);

function buscarTarjetas(){
    const texto = inputBusqueda.value.toLowerCase();
    const columnas = document.querySelectorAll("#filaTarjetas .col");

    columnas.forEach((columna) => {
        const titulo = columna.querySelector(".tarjeta-titulo").textContent.toLowerCase();

        if(titulo.includes(texto)){
            columna.style.display = "";
        }else{
            columna.style.display = "none";
        }
    });
}

// Selector de temas (claro, oscuro, personalizado)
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
            // Usamos TU forma original de abrir modal
            modalColores.style.display = "flex";
        }
    });
}

// Botón para aplicar colores personalizados
btnAplicar.addEventListener("click", function(){
    const colorHeader = document.getElementById("colorHeader").value;
    const colorFooter = document.getElementById("colorFooter").value;
    const colorMain = document.getElementById("colorMain").value;
    
    document.querySelector("header").style.backgroundColor = colorHeader;
    document.querySelector("footer").style.backgroundColor = colorFooter;
    galeria.style.backgroundColor = colorMain;
    
    // Tu forma original de cerrar modal
    modalColores.style.display = "none";
});

// Abrir modal de añadir tarjeta (TU forma original)
btnAñadir.addEventListener("click", function(){
    modalAñadir.style.display = "flex";
});

// Guardar nueva tarjeta
btnGuardar.addEventListener("click", guardarTarjeta);

function guardarTarjeta(){
    let titulo = document.getElementById("titulo").value;
    let texto = document.getElementById("descripcion").value;
    let inputImagen = document.getElementById("imagen");

    if (titulo !== "" && texto !== "" && inputImagen.files.length > 0) {
        let archivo = inputImagen.files[0];
        let reader = new FileReader();
        
        reader.onload = function(element) {
            let imagenSrc = element.target.result;
            
            filaTarjetas.innerHTML += `
                <div class="col">
                    <div class="tarjeta">
                        <img src="${imagenSrc}" class="tarjeta-imagen">
                        <div class="tarjeta-contenido">
                            <h3 class="tarjeta-titulo">${titulo}</h3>
                            <p class="tarjeta-texto">${texto}</p>
                        </div>
                    </div>
                </div>
            `;
        
            // Tu forma original de cerrar modal
            modalAñadir.style.display = "none";
            
            // Limpiar campos
            document.getElementById("titulo").value = "";
            document.getElementById("descripcion").value = "";
            document.getElementById("imagen").value = "";
            totalTarjetas++;
        };
        reader.readAsDataURL(archivo);
    }
}

// Tus funciones originales de cerrar modales
function cerrarModal() {
    modalAñadir.style.display = "none";
}

function cerrarModalColores() {
    modalColores.style.display = "none";
}

// Función para reiniciar búsqueda
function reiniciarBusqueda(){
    inputBusqueda.value = "";
    const columnas = document.querySelectorAll("#filaTarjetas .col");
    columnas.forEach((columna) => {
        columna.style.display = "";
    });
}