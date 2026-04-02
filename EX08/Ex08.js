document.getElementById("btnAdd").addEventListener("click", function(){

let diciplinaDigitada = document.getElementById("novoItem").value;

let novoItem = document.createElement("li");

novoItem.textContent = diciplinaDigitada;

document.getElementById("lista").appendChild(novoItem);

document.getElementById("novoItem").value = "";

});