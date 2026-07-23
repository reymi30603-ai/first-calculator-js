


const calculadora={
    calcu:null,
    pantalla:null,
    botonesNumeros:null,
    botonesOperadores:null,
    esSegundoNumero:false,
    segundoNumero:"",
    operadoresInvisibles:null
    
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
    calculadora.operadoresInvisibles=document.querySelectorAll(".invisible")
}

    function eventosOperadores(){
        calculadora.botonesOperadores.forEach(boton=> {
            boton.addEventListener("click",(event)=>{
                if(boton.classList.contains("invisible")){
                    igualar(boton)
                borrarTodo(boton)
                }
                else{
                quitarCero()
                primerNumero() 
                operador(boton)
                calculadora.esSegundoNumero = true 
        calculadora.pantalla.textContent += boton.textContent 
                }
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
        console.log("Este es el primer numero "+ calculadora.primerNumero)
        
        
    }
    function segundoNumero(botone){
        if(calculadora.esSegundoNumero==true){
            calculadora.segundoNumero += botone.textContent
            console.log("Este es el segundo numero"+calculadora.segundoNumero)
        }
        else{
            console.log("no hay segundo numero")
        }
    }    
    function operador(boton){
        calculadora.operador=boton.textContent
        console.log(calculadora.operador)
}
    function igualar(boton){
        if(boton.textContent=="="){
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
        calculadora.primerNumero = calculadora.resultado
        calculadora.esSegundoNumero=false
        calculadora.segundoNumero =""
    }
}


    function borrarTodo(boton){
        if(boton.textContent=="ac"){
                calculadora.pantalla.textContent="0"
                }
                
    }


