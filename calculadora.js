


const calculadora={
    calcu:null,
    pantalla:null,
    botonesNumeros:null,
    botonesOperadores:null
}
iniciarCalculadora()

function iniciarCalculadora(){
        obtenerElementos()
        eventos()
}

function obtenerElementos(){
    calculadora.pantalla=document.getElementById("pantalla")
    calculadora.botonesOperadores=document.querySelectorAll(".operadores")
    calculadora.botonesNumeros=document.querySelectorAll(".numero")
    calculadora.calcu=document.getElementById("calcu")
}

function eventos(){
    calculadora.botonesOperadores.forEach(boton=> {
        boton.addEventListener("click",()=>{
            calculadora.pantalla.textContent = boton.textContent
        })
    });


}
