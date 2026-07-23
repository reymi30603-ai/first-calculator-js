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
                 if(boton.textContent=="<<"){
                boton.textContent=""
            }
                if(boton.classList.contains("invisible")){
                    igualar(boton)
                borrarTodo(boton)
                borrarUltimo(boton)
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
    }
    function segundoNumero(botone){
        if(calculadora.esSegundoNumero==true){
            calculadora.segundoNumero += botone.textContent
        }
    }    


    function operador(boton){
        calculadora.operador=boton.textContent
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
    function borrarUltimo(boton){
        if(boton.textContent=="BACK"){
        calculadora.pantalla.textContent= calculadora.pantalla.textContent.slice(0,calculadora.pantalla.textContent.length -1)
        }
        if(calculadora.pantalla.textContent ==""){
            calculadora.pantalla.textContent="0"
            calculadora.segundoNumero=""
            
        }
    }
    function borrarTodo(boton){
        if(boton.textContent=="ac"){
                calculadora.pantalla.textContent="0"
                }
    }


