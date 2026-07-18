const pantalla = document.getElementById("pantalla")
const calcu = document.getElementById("calcu")
const suma = document.getElementById("suma")
const igual =document.getElementById("igual")
const resta = document.getElementById("resta")
const multiplicar = document.getElementById("multiplicar")
const dividir = document.getElementById("dividir")
const ac = document.getElementById("ac")
let segundoNumero =false
let primerNumero =""
calcu.addEventListener("click",(e)=>{
    const clicqueado = e.target
    if(!clicqueado.classList.contains("boton")){return pantalla.textContent}
    if(pantalla.textContent==0){pantalla.textContent=""}
    pantalla.textContent= pantalla.textContent + clicqueado.textContent 
    if(segundoNumero===false) {
    primerNumero+=clicqueado.textContent
    console.log(primerNumero + " Primer Numero")
    }
    else if
    (clicqueado.classList.contains("numero")){
    segundoNumero+=clicqueado.textContent
    
    console.log(segundoNumero + " Segundo Numero")
    } 
    if(e.target==ac){
        pantalla.textContent=0
        primerNumero=""
        segundoNumero=false
    }
})
suma.addEventListener("click",()=>{
    segundoNumero=""
})
resta.addEventListener("click",()=>{
    segundoNumero=""
})
dividir.addEventListener("click",()=>{
    segundoNumero=""
})
multiplicar.addEventListener("click",()=>{
    segundoNumero=""
})

igual.addEventListener("click",()=>{
    if(pantalla.textContent.includes("+")){
    const resultado =Number(primerNumero) + Number(segundoNumero)
    pantalla.textContent = resultado}
    
    if(pantalla.textContent.includes("-")){
        const resultado = Number(primerNumero)-Number(segundoNumero)
        pantalla.textContent=resultado
    }
    if(pantalla.textContent.includes("/")){
      const  resultado = Number(primerNumero)/Number(segundoNumero)
        pantalla.textContent=resultado
    }
    if(pantalla.textContent.includes("*")){
        const resultado = Number(primerNumero)*Number(segundoNumero)
        pantalla.textContent=resultado
    }
})


