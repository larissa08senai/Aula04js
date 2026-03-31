document.getElementById("btnItem01").addEventListener("click", function() {
    var prmTec = document.querySelector("li");

    document.getElementById("inpItem").value = prmTec.textContent;
});

document.getElementById("btnItem02").addEventListener("click", function() {
    var ultTec = document.querySelectorAll("li");

    document.getElementById("inpItem").value = ultTec[3].textContent;
});