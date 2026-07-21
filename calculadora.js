


const calculadora={
    calcu:null,
    pantalla:null,
    botonesNumeros:null,
    botonesOperadores:null,
    esSegundoNumero:false,
    segundoNumero:"",
    numeros:""
}
iniciarCalculadora()

function iniciarCalculadora(){
        obtenerElementos()
        eventosOperadores()
        eventosNumeros()
}

function obtenerElementos(){
    calculadora.pantalla=document.getElementById("pantalla")
    calculadora.botonesOperadores=document.querySelectorAll(".operadores")
    calculadora.botonesNumeros=document.querySelectorAll(".numero")
    calculadora.calcu=document.getElementById("calcu")
}

    function eventosOperadores(){
        calculadora.botonesOperadores.forEach(boton=> {
            boton.addEventListener("click",(event)=>{
                if(boton.textContent=="="){
                    boton.textContent=""
                    igualar()
                } 
                if(boton.textContent=="ac"){
                borrarTodo()
                boton.textContent="0"
                }
                quitarCero()
                primerNumero() 
                operador(boton)
                calculadora.esSegundoNumero = true 
        calculadora.pantalla.textContent += boton.textContent 
        })
    
                })
            }
    function eventosNumeros(){
        calculadora.botonesNumeros.forEach(botone=>{
        botone.addEventListener("click",()=>{
            quitarCero()
        segundoNumero(botone)
            calculadora.pantalla.textContent += botone.textContent
        })
    })
}
    function quitarCero(){
    if(calculadora.pantalla.textContent==0){
            calculadora.pantalla.textContent ="" 
}
}



    function primerNumero(){
        calculadora.primerNumero=calculadora.pantalla.textContent
        
        
    }
    function segundoNumero(botone){
        if(calculadora.esSegundoNumero==true){
            calculadora.segundoNumero += botone.textContent
            
        }
        else{
            console.log("no hay segundo numero")
        }
    }    
    function operador(boton){
        calculadora.operador=boton.textContent
        console.log(calculadora.operador)
}
    function igualar(){
    switch(calculadora.operador){
        case "+":calculadora.resultado= Number(calculadora.primerNumero) + Number(calculadora.segundoNumero)
                        break
        case "-":calculadora.resultado= Number(calculadora.primerNumero) - Number(calculadora.segundoNumero)
                        break
        case "*":calculadora.resultado= Number(calculadora.primerNumero) * Number(calculadora.segundoNumero)
                        break
        case "/":calculadora.resultado= Number(calculadora.primerNumero) / Number(calculadora.segundoNumero)
                        break
    }  
        calculadora.pantalla.textContent = calculadora.resultado    
    }
    function borrarTodo(){
        calculadora.pantalla.textContent=""
    }


