document.getElementById("btnAdd").addEventListener("click", function() {
    var texto = document.getElementById("inpTecnologia").value;

    if (texto != "") {
        var item = document.createElement("li");
        item.textContent = texto;

        document.getElementById("listaTecnologias").appendChild(item);
    }
});