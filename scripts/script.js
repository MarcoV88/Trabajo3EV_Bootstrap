const galeria = document.getElementById("galeria");
const btnBuscar = document.getElementById("buscar");
const btnClaro = document.getElementById("claro");
const btnOscuro = document.getElementById("oscuro");
const btnPersonalizado = document.getElementById("personalizado");
const btnAnadir = document.getElementById("anadir");
const btnGuardar = document.getElementById("guardar");
const btnAplicar = document.getElementById("aplicarEstilos");

const inputBusqueda = document.getElementById("busqueda");
const modalAnadir = document.getElementById("modalAnadir");
const modalColores = document.getElementById("modalColoresPersonalizados");

let totalTarjetas = 0;
let modoOscuro = false;

fetch("data/data.xml").then((response) => response.text())
    .then((data) => {

        const parser = new DOMParser();
        const xml = parser.parseFromString(data, "text/xml");
        const estadios = xml.getElementsByTagName("estadio");

        for(let estadio of estadios){

            const nombre = estadio.getElementsByTagName("nombre")[0].textContent;
            const texto = estadio.getElementsByTagName("texto")[0].textContent;
            const imagen = estadio.getElementsByTagName("imagen")[0].textContent;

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

btnClaro.addEventListener("click", function(){
    document.body.classList.remove("oscuro");
    modoOscuro = false;
});

btnOscuro.addEventListener("click", function(){
    document.body.classList.add("oscuro");
    modoOscuro = true;
});

btnPersonalizado.addEventListener("click", function(){
    modalColores.style.display = "flex";
});

btnAplicar.addEventListener("click", function(){
    
    const colorHeader = document.getElementById("colorHeader").value;
    const colorFooter = document.getElementById("colorFooter").value;
    const colorMain = document.getElementById("colorMain").value;
    
    document.querySelector("header").style.backgroundColor = colorHeader;
    document.querySelector("footer").style.backgroundColor = colorFooter;
    galeria.style.backgroundColor = colorMain;
    
    modalColores.style.display = "none";
});

btnAnadir.addEventListener("click", function(){
    modalAnadir.style.display = "flex";
});

btnGuardar.addEventListener("click", guardarTarjeta);

function guardarTarjeta(){
    
    const titulo = document.getElementById("titulo").value;
    const texto = document.getElementById("descripcion").value;
    
    if(titulo !== "" && texto !== ""){

        galeria.innerHTML += `
        
        <div class="tarjeta">
            <img src="https://via.placeholder.com/300" class="tarjeta-imagen">
            <div class="tarjeta-contenido">
                <h3 class="tarjeta-titulo">${titulo}</h3>
                <p class="tarjeta-texto">${texto}</p>
            </div>
        </div>
        `;
        
        modalAnadir.style.display = "none";
        document.getElementById("titulo").value = "";
        document.getElementById("descripcion").value = "";
        totalTarjetas++;
    }
}

function cerrarModales(){
    modalAnadir.style.display = "none";
    modalColores.style.display = "none";
}

document.querySelectorAll(".modal button:last-child").forEach((boton) => {
    boton.addEventListener("click", cerrarModales);
});

function reiniciarBusqueda(){
    inputBusqueda.value = "";
    const tarjetas = document.querySelectorAll(".tarjeta");
    tarjetas.forEach((tarjeta) => {
        tarjeta.style.display = "flex";
    });
}