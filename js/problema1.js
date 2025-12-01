function calcularMinimo(){
    const p1 = parseInt(document.getElementById("p1").value);
    const p2 = parseInt(document.getElementById("p2").value);
    const p3 = parseInt(document.getElementById("p3").value);
    if (isNaN(p1) || isNaN(p2) || isNaN(p3)){
        mostrarMensaje('danger', 'Los valores deben ser enteros.');
    }
    var promedio = (p1 + p2 + p3) / 3;
    var resultado = ((promedio / 100) * 0.6) *100;
            if (resultado + 40 >= 91){
                mostrarMensaje('success', 'Puedes pasar con A');
             } else{
                mostrarMensaje('danger', 'Imposible pasar con A');
             }
            if (resultado + 40 >= 81){
                mostrarMensaje('success', 'Puedes pasar con B');
             } else{
                mostrarMensaje('danger', 'Imposible pasar con B');
             }
            if (resultado + 40 >= 71){
                mostrarMensaje('success', 'Puedes pasar con C');
             } else{
                mostrarMensaje('danger', 'Imposible pasar con C');
             }
            if (resultado + 40 >= 61){
                mostrarMensaje('success', 'Puedes pasar con D');
             } else{
                mostrarMensaje('danger', 'Imposible pasar con D');
             }
             if (resultado + 40 <= 60){
                mostrarMensaje('warning', 'Fracasas con F');}
    return;
    function mostrarMensaje(tipo, idContenedor, texto){
        const mensaje = document.getElementById(idContenedor);
        mensaje.className = `alert alert-${tipo}`;
        mensaje.textContent = texto;
    }
}