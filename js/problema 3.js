function parImpar(){
    const n1 = parseInt(document.getElementById("n1").value);
    const n2 = parseInt(document.getElementById("n2").value);
    try{
        if (isNaN(n1) || isNaN(n2)){
            mostrarMensaje('danger', 'Los valores deben ser enteros.');
        }
        if (n1 % 2 == 0){
            mostrarMensaje('success', 'Es un número con cifras exclusivamente pares.');
        } else {
            mostrarMensaje('danger', 'No es un número con cifras exclusivamente pares.');
        }
        if (n2 % 2 != 0){
        mostrarMensaje('success', 'Es un número con cifras exclusivamente impares.');
        } else {
        mostrarMensaje('danger', 'No es un número con cifras exclusivamente impares.');
        }
        return;
    } catch(err){
        console.error(err);
    }
    function mostrarMensaje(tipo, idContenedor, texto){
        const mensaje = document.getElementById(idContenedor);
        mensaje.className = `alert alert-${tipo}`;
        mensaje.textContent = texto;
    }
}