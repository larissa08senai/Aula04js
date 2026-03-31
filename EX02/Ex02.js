document.getElementById("btnQuantidade").addEventListener("click", function() {
    var itenstec=document.getElementsByTagName("li");
    var quantidade=itenstec.length;

    document.getElementById("inpQuantidade").value=quantidade;
});