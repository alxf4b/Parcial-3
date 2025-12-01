function sumaMatriz(){
    const n1 = parseInt(document.getElementById("mb-3").value);
    const n2 = parseInt(document.getElementById("mb-3").value);
    if (isNaN(n1) || isNaN(n2)){
        mostrarMensaje('danger', 'Los valores deben ser enteros.');
    }
function mostrarMensaje(tipo, idContenedor, texto){
        const mensaje = document.getElementById(idContenedor);
        mensaje.className = `alert alert-${tipo}`;
        mensaje.textContent = texto;
    }
}