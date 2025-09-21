let amigos = [];
let input = document.getElementById("amigo");

function limparListas(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    participantes.innerHTML = "";
    normas.innerHTML = "";
    return lista;
}

function listarParticipantes(){
    lista = limparListas();
    if (amigos.length >= 1){
    let participantes = document.getElementById("participantes");
    participantes.innerHTML = "Participantes:";
    let normas = document.getElementById("normas");
    normas.innerHTML = "Clique no nome para remover o participante.";
    }
    for(i = 0; i < amigos.length; i++){
        lista.innerHTML += `<li class="formato" onclick="removerParticipante(${i})">${amigos[i]}</li>`;
    }
}

function adicionarAmigo() {
    input = document.getElementById("amigo");
    let nome = input.value;
    if (nome == ""){
        let titulo = document.getElementById("titulo");
        titulo.innerHTML = "Por favor, insira um nome.";
    } else {
        titulo.innerHTML = "Digite o nome dos seus amigos";
        amigos.push(nome);
        listarParticipantes();
        input.value = ""; 
        resultado.innerHTML = "";
    }
}
   
function sortearAmigo() {
    if (amigos.length != 0){
        let num = parseInt(Math.random() * amigos.length);
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = `O amigo secreto sorteado é: ${amigos[num]}`;
        amigos.splice(num, 1);
        listarParticipantes();
    } else {
        resultado.innerHTML = "Adicione participantes ao sorteio.";
        limparListas();
    }
}

function removerParticipante(num){
    amigos.splice(num,1);
    listarParticipantes();
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        adicionarAmigo();
    }
});