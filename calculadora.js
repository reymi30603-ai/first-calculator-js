const pantalla = document.getElementById("pantalla")
const calcu = document.getElementById("calcu")
calcu.addEventListener("click",(e)=>{
    const cliqueado = e.target
    if(!cliqueado.classList.contains("boton")){return pantalla.textContent}
    if(pantalla.textContent==0){pantalla.textContent=""}
    pantalla.textContent= pantalla.textContent + cliqueado.textContent 
})
