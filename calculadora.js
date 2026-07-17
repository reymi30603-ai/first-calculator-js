const pantalla = document.getElementById("pantalla")
const calcu = document.getElementById("calcu")
calcu.addEventListener("click",(e)=>{
    const cliqueado = e.target
    pantalla.textContent = pantalla.textContent + cliqueado.textContent 
})