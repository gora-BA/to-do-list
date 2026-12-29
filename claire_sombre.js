const Energie = document.querySelector(".Energie");
const monp = document.querySelector("#monp");
function cafe(){
    Energie.style.backgroundColor = "red";
    monp.textContent = "STATUT: Energie max";
}

function travailler(){
    Energie.style.backgroundColor = "yellow";
    monp.textContent = "STATUT: Energie redoutable👌";
}
function finjournee(){
    Energie.style.backgroundColor = "black";
    monp.textContent = "STATUT: Energie fini😒";
}









