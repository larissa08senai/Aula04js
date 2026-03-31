document.getElementById("btnDelete").addEventListener("click", function() {
    let excluir = document.getElementById("tecnologias");

    excluir.removeChild(excluir.lastElementChild);
});