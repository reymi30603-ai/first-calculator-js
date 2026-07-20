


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
                quitarCero()
        calculadora.pantalla.textContent += boton.textContent      
        })
                })
    calculadora.botonesNumeros.forEach(boton=>{
        boton.addEventListener("click",()=>{
            quitarCero()
            calculadora.pantalla.textContent += boton.textContent
            primerNumero()
            })
                })
}
function primerNumero(){
        if(calculadora.pantalla.textContent!==calculadora.botonesOperadores){
        calculadora.primerNumero=calculadora.pantalla.textContent
        }
        else{
            calculadora.primerNumero
            calculadora.segundoNumero=true
        }
        console.log(calculadora.primerNumero)
}
function segundoNumero(){
    if(calculadora.segundoNumero==true){
        calculadora.segundoNumero+=calculadora.pantalla.textContent
        console.log(calculadora.segundoNumero)
    }
}





function quitarCero(){
    if(calculadora.pantalla.textContent==0){
            calculadora.pantalla.textContent ="" 
}
}

