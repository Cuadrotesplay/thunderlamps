function mostrarMensaje() {
    alert("Thunderlamps 💡 Potencia y calidad garantizada.");
}

function saludarCliente() {
    let nombre = document.getElementById("cliente").value;
    if(nombre === "") {
        alert("Por favor escribe tu nombre");
    } else {
        alert("Gracias por tu interés, " + nombre + " 🚗");
    }
}