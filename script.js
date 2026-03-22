document.getElementById("formPedido").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = this[0].value;
    let correo = this[1].value;
    let pedido = this[2].value;

    let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos.push({nombre, correo, pedido});

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    alert("Pedido enviado 💖");
});