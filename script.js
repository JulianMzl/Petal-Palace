const boton = document.querySelector("button");

boton.addEventListener("click", () => {
    alert("Bienvenido a Petal Palace 🌸");
});


const testimonios = document.querySelectorAll(".comentario");

let index = 0;

function cambiarTestimonio(){

    testimonios[index].classList.remove("active");

    index++;

    if(index >= testimonios.length){
        index = 0;
    }

    testimonios[index].classList.add("active");
}

setInterval(cambiarTestimonio, 3000);