let amigos=[]

function agregarAmigo(){
let nombre= document.getElementById("amigo").value;
if(nombre === ""){
    alert("Por favor, inserte un nombre");
}else{
    amigos.push(nombre);
    document.getElementById("amigo").value = "";
    console.log(amigos);
    mostrarAmigos()
}
}
function mostrarAmigos(){
    let lista = document.getElementById("listaAmigos"); 
    lista.innerHTML = ""; 
    for(let i = 0; i < amigos.length; i++) { 
        lista.innerHTML += "<li>" + amigos[i] + "</li>"; 
    }
}
function sortearAmigos(){
    let resultado = document.getElementById("resultado");
    let lista = document.getElementById("listaAmigos"); 
    if (amigos.length === 0){
        resultado.innerHTML = "<li>No hay amigos para sortear.</li>";
        lista.innerHTML = ""; 
        return;
    }
    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indice];
    resultado.innerHTML = `<li>El amigo secreto sorteado es: <strong>${amigoSorteado}</strong></li>`;
    lista.innerHTML = "" 
}



