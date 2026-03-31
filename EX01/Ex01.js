document.getElementById("btnExibir").addEventListener("click", function() {
    var itensTec=document.getElementsByTagName("li");
    var texto= [];

    for(var i=0; i < itensTec.length; i++){
        texto.push(itensTec[i].textContent);
    }

    document.getElementById("inpExibir").value=texto.join(", ");
});